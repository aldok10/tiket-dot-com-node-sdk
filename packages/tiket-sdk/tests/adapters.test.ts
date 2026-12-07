import { AxiosHttpAdapter, FetchHttpAdapter } from '@aldok10/tiket-sdk/tiket.adapters';
import type { TiketLogger } from '@aldok10/tiket-sdk/tiket.interfaces';
import { afterEach, describe, expect, it, vi } from 'vitest';

const logger: TiketLogger = { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() };

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('FetchHttpAdapter', () => {
  type C = {
    name: string;
    config: {
      method: 'GET' | 'POST';
      url: string;
      headers: Record<string, string>;
      params?: Record<string, unknown>;
      data?: unknown;
      timeoutMs?: number;
    };
    fetchMock: () => { response?: any; error?: any };
    assert: (res: any, fetchSpy: any) => void | Promise<void>;
  };

  const cases: C[] = [
    {
      name: 'JSON response, params filtered, headers mapped',
      config: {
        method: 'GET',
        url: 'https://api.test/thing',
        headers: { A: '1' },
        params: { a: 1, b: null, c: undefined, d: 'x' },
        timeoutMs: 5000,
      },
      fetchMock: () => ({
        response: new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'x-test': 'yes' },
        }),
      }),
      assert: async (res, fetchSpy) => {
        expect(res.status).toBe(200);
        expect(res.data).toEqual({ ok: true });
        expect(res.headers['x-test']).toBe('yes');
        const calledUrl = String(fetchSpy.mock.calls[0][0]);
        expect(calledUrl).toContain('a=1');
        expect(calledUrl).toContain('d=x');
        expect(calledUrl).not.toContain('b=');
        expect(calledUrl).not.toContain('c=');
        expect(fetchSpy.mock.calls[0][1].method).toBe('GET');
      },
    },
    {
      name: 'JSON body is sent when data is present',
      config: { method: 'POST', url: 'https://api.test/thing', headers: {}, data: { x: 1 } },
      fetchMock: () => ({
        response: new Response(JSON.stringify({ id: 1 }), { status: 201, headers: {} }),
      }),
      assert: async (res, fetchSpy) => {
        expect(res.status).toBe(201);
        expect(fetchSpy.mock.calls[0][1].body).toBe(JSON.stringify({ x: 1 }));
      },
    },
    {
      name: 'body is undefined when data is absent (204)',
      config: { method: 'GET', url: 'https://api.test/thing', headers: {} },
      fetchMock: () => ({
        response: new Response(null, { status: 204, headers: {} }),
      }),
      assert: async (res, fetchSpy) => {
        expect(res.status).toBe(204);
        expect(res.data).toBeUndefined();
        expect(fetchSpy.mock.calls[0][1].body).toBeUndefined();
      },
    },
    {
      name: 'non-JSON response is kept as text and logger.debug is called',
      config: { method: 'GET', url: 'https://api.test/plain', headers: {} },
      fetchMock: () => ({
        response: new Response('NOT-JSON', { status: 200, headers: {} }),
      }),
      assert: async (res) => {
        expect(res.data).toBe('NOT-JSON');
        expect(logger.debug).toHaveBeenCalled();
      },
    },
  ];

  it.each(cases)('$name', async ({ config, fetchMock, assert }) => {
    const mock = fetchMock();
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => {
      if (mock.error) throw mock.error;
      return mock.response;
    });
    const adapter = new FetchHttpAdapter(logger);
    const res = await adapter.request(config);
    await assert(res, fetchSpy);
  });

  it('timeout memanggil abort (signal aborted)', async () => {
    vi.useFakeTimers();
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation((_url: any, init: any) => {
      return new Promise((_resolve, reject) => {
        init.signal.addEventListener('abort', () => reject(new Error('aborted')));
      }) as any;
    });
    const adapter = new FetchHttpAdapter(logger);
    const p = adapter.request({
      method: 'GET',
      url: 'https://api.test/slow',
      headers: {},
      timeoutMs: 10,
    });
    const assertion = expect(p).rejects.toThrow('aborted');
    await vi.advanceTimersByTimeAsync(20);
    await assertion;
    expect(fetchSpy).toHaveBeenCalled();
  });

  it('uses default timeout and default logger', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('{}', { status: 200 }));
    const adapter = new FetchHttpAdapter();
    const res = await adapter.request({ method: 'GET', url: 'https://api.test/def', headers: {} });
    expect(res.status).toBe(200);
    expect(fetchSpy).toHaveBeenCalled();
  });
});

describe('AxiosHttpAdapter', () => {
  it.each([
    {
      name: 'normalizes response with undefined headers',
      axiosResponse: { status: 200, data: { ok: 1 }, headers: undefined },
      config: {
        method: 'GET' as const,
        url: 'https://a',
        headers: {},
        params: { q: 1 },
        data: undefined,
        timeoutMs: 1000,
      },
      expectRes: { status: 200, data: { ok: 1 }, headers: {} },
    },
    {
      name: 'normalizes headers and skips undefined values',
      axiosResponse: {
        status: 201,
        data: 'ok',
        headers: { 'x-a': '1', 'x-b': undefined, 'x-c': 2 },
      },
      config: { method: 'POST' as const, url: 'https://a', headers: {}, data: { a: 1 } },
      expectRes: { status: 201, data: 'ok', headers: { 'x-a': '1', 'x-c': '2' } },
    },
  ])('$name', async ({ axiosResponse, config, expectRes }) => {
    const axios = { request: vi.fn().mockResolvedValue(axiosResponse) };
    const adapter = new AxiosHttpAdapter(axios as any, logger);
    const res = await adapter.request(config);
    expect(res).toEqual(expectRes);
    expect(axios.request).toHaveBeenCalledWith({
      method: config.method,
      url: config.url,
      headers: config.headers,
      params: config.params,
      data: config.data,
      timeout: config.timeoutMs,
    });
  });

  it.each([
    {
      name: 'axios error with response is normalized',
      error: { response: { status: 400, data: { message: 'bad' }, headers: { 'x-e': '1' } } },
      assert: async (p: Promise<any>) => {
        const res = await p;
        expect(res.status).toBe(400);
        expect(res.data).toEqual({ message: 'bad' });
        expect(res.headers['x-e']).toBe('1');
      },
    },
    {
      name: 'axios error with response without headers',
      error: { response: { status: 500, data: 'err', headers: undefined } },
      assert: async (p: Promise<any>) => {
        const res = await p;
        expect(res.status).toBe(500);
        expect(res.headers).toEqual({});
      },
    },
  ])('$name', async ({ error, assert }) => {
    const axios = { request: vi.fn().mockRejectedValue(error) };
    const adapter = new AxiosHttpAdapter(axios as any, logger);
    await assert(adapter.request({ method: 'GET', url: 'https://x', headers: {} }));
    expect(logger.debug).toHaveBeenCalled();
  });

  it('error without response is rethrown', async () => {
    const err = new Error('network');
    const axios = { request: vi.fn().mockRejectedValue(err) };
    const adapter = new AxiosHttpAdapter(axios as any, logger);
    await expect(adapter.request({ method: 'GET', url: 'https://x', headers: {} })).rejects.toThrow(
      'network',
    );
    expect(logger.debug).toHaveBeenCalled();
  });

  it('non-Error throw without response is rethrown', async () => {
    const axios = { request: vi.fn().mockRejectedValue('boom') };
    const adapter = new AxiosHttpAdapter(axios as any); // default logger
    await expect(adapter.request({ method: 'GET', url: 'https://x', headers: {} })).rejects.toBe(
      'boom',
    );
  });
});
