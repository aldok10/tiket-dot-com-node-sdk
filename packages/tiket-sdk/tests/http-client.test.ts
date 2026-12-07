import { TIKET_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import type {
  TiketHttpAdapter,
  TiketLogger,
  TiketModuleOptions,
  TiketRequestConfig,
  TiketRequestIdentity,
  TiketTransportResponse,
} from '@aldok10/tiket-sdk/tiket.interfaces';
import {
  TiketApiError,
  TiketHttpClient,
  TiketHttpService,
} from '@aldok10/tiket-sdk/tiket-http.service';
import { describe, expect, it, vi } from 'vitest';

class MockIdentity extends (class {} as any) implements TiketRequestIdentity {
  requestId(): string {
    return 'req-id';
  }
  timestamp(): string {
    return '1700000000';
  }
}

class MockAdapter implements TiketHttpAdapter {
  calls: TiketRequestConfig[] = [];
  responses: Array<TiketTransportResponse<any> | Error> = [];
  async request<T = unknown>(config: TiketRequestConfig): Promise<TiketTransportResponse<T>> {
    this.calls.push(config);
    const next = this.responses.shift() ?? { status: 200, data: {} as T, headers: {} };
    if (next instanceof Error) throw next;
    return next as TiketTransportResponse<T>;
  }
}

const logger: TiketLogger = { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() };

function makeClient(overrides: Partial<TiketModuleOptions> = {}, adapter = new MockAdapter()) {
  const options: TiketModuleOptions = {
    apiHost: 'https://api.test/',
    clientId: 'cid',
    logger,
    adapter,
    identity: new MockIdentity() as any,
    ...overrides,
  };
  const client = new TiketHttpClient(options);
  return { client, adapter, options };
}

describe('TiketHttpClient constructor / interceptor', () => {
  it.each([
    {
      name: 'trims slash and injects default headers + corporateId',
      opts: { corporateId: 'corp1' },
      expectCorporate: true,
    },
    { name: 'without corporateId', opts: { corporateId: undefined }, expectCorporate: false },
  ])('$name', async ({ opts, expectCorporate }) => {
    const adapter = new MockAdapter();
    adapter.responses.push({ status: 200, data: { ok: true }, headers: {} });
    const { client } = makeClient({ accessToken: 'tok', ...opts }, adapter);
    const [res, err] = await client.request({
      method: 'GET',
      url: 'https://api.test/api/x',
      headers: { 'X-Custom': '1' },
      auth: false,
    });
    expect(err).toBeNull();
    expect(res?.status).toBe(200);
    const sent = adapter.calls[0];
    expect(sent.headers['Content-Type']).toBe('application/json');
    expect(sent.headers['X-Client-ID']).toBe('cid');
    expect(sent.headers['X-Request-ID']).toBe('req-id');
    expect(sent.headers['X-Timestamp']).toBe('1700000000');
    expect(sent.headers['X-Custom']).toBe('1');
    if (expectCorporate) expect(sent.headers['X-Corporate-ID']).toBe('corp1');
    else expect(sent.headers['X-Corporate-ID']).toBeUndefined();
  });

  it('uses default DefaultTiketRequestIdentity and FetchHttpAdapter when not injected', () => {
    // only verifies construction does not throw; default adapters are created
    const client = new TiketHttpClient({ apiHost: 'https://api.test', clientId: 'cid' });
    expect(client).toBeInstanceOf(TiketHttpService);
  });
});

describe('TiketHttpClient.getAccessToken / setAccessToken', () => {
  it.each([
    {
      name: 'returns static token when already set',
      setup: () => makeClient({ accessToken: 'static' }),
      run: async (ctx: ReturnType<typeof makeClient>) => ctx.client.getAccessToken(),
      assert: (r: any, ctx: ReturnType<typeof makeClient>) => {
        expect(r).toEqual(['static', null]);
        expect(ctx.adapter.calls.length).toBe(0);
      },
    },
    {
      name: 'errors when token and clientSecret are missing',
      setup: () => makeClient({ accessToken: undefined, clientSecret: undefined }),
      run: async (ctx: ReturnType<typeof makeClient>) => ctx.client.getAccessToken(),
      assert: (r: any) => {
        expect(r[0]).toBeNull();
        expect(r[1]).toBeInstanceOf(TiketApiError);
        expect(r[1].message).toContain('accessToken or clientSecret');
      },
    },
  ])('$name', async ({ setup, run, assert }) => {
    const ctx = setup();
    const r = await run(ctx);
    assert(r, ctx);
  });

  it('generates token successfully then caches it', async () => {
    const adapter = new MockAdapter();
    adapter.responses.push({
      status: 200,
      data: { data: { authorizationToken: 'gen-token' } },
      headers: {},
    });
    const { client } = makeClient({ accessToken: undefined, clientSecret: 'sec' }, adapter);
    const r1 = await client.getAccessToken();
    expect(r1).toEqual(['gen-token', null]);
    expect(adapter.calls[0].url).toBe(`https://api.test${TIKET_API_PREFIX}/auth/generate`);
    expect(adapter.calls[0].method).toBe('POST');
    // cached
    const r2 = await client.getAccessToken();
    expect(r2).toEqual(['gen-token', null]);
    expect(adapter.calls.length).toBe(1);
  });

  it('token generation fails when request errors', async () => {
    const adapter = new MockAdapter();
    adapter.responses.push(new Error('boom'));
    const { client } = makeClient({ accessToken: undefined, clientSecret: 'sec' }, adapter);
    const [tok, err] = await client.getAccessToken();
    expect(tok).toBeNull();
    expect(err).toBeInstanceOf(TiketApiError);
    expect(err?.message).toBe('boom');
  });

  it('token generation fails when authorizationToken is empty', async () => {
    const adapter = new MockAdapter();
    adapter.responses.push({ status: 200, data: { data: {} }, headers: {} });
    const { client } = makeClient({ accessToken: undefined, clientSecret: 'sec' }, adapter);
    const [tok, err] = await client.getAccessToken();
    expect(tok).toBeNull();
    expect(err?.message).toContain('did not return authorizationToken');
    expect(err?.status).toBe(200);
  });

  it('setAccessToken overrides the token', async () => {
    const { client, adapter } = makeClient({ accessToken: undefined, clientSecret: undefined });
    client.setAccessToken('manual');
    adapter.responses.push({ status: 200, data: { ok: 1 }, headers: {} });
    const [res, err] = await client.get('/api', '/x');
    expect(err).toBeNull();
    expect(res).toEqual({ ok: 1 });
    expect(adapter.calls[0].headers.Authorization).toBe('Bearer manual');
  });
});

describe('TiketHttpClient.request timeout & auth', () => {
  it.each([
    {
      name: 'uses config.timeoutMs when provided',
      options: { timeoutMs: 1000 },
      config: { timeoutMs: 5000 },
      expected: 5000,
    },
    {
      name: 'uses options.timeoutMs when config is missing',
      options: { timeoutMs: 1000 },
      config: {},
      expected: 1000,
    },
    { name: 'defaults to 30000 when both are missing', options: {}, config: {}, expected: 30000 },
  ])('$name', async ({ options, config, expected }) => {
    const adapter = new MockAdapter();
    adapter.responses.push({ status: 200, data: {}, headers: {} });
    const { client } = makeClient({ accessToken: 't', ...options }, adapter);
    await client.request({
      method: 'GET',
      url: 'https://api.test/x',
      headers: {},
      auth: false,
      ...config,
    });
    expect(adapter.calls[0].timeoutMs).toBe(expected);
  });

  it('auth defaults to true: fetches token and sets Authorization', async () => {
    const adapter = new MockAdapter();
    adapter.responses.push({ status: 200, data: { ok: 1 }, headers: {} });
    const { client } = makeClient({ accessToken: 'tok' }, adapter);
    await client.request({ method: 'GET', url: 'https://api.test/x', headers: {} });
    expect(adapter.calls[0].headers.Authorization).toBe('Bearer tok');
  });

  it('auth true but getAccessToken failure returns error', async () => {
    const { client } = makeClient({ accessToken: undefined, clientSecret: undefined });
    const [res, err] = await client.request({
      method: 'GET',
      url: 'https://api.test/x',
      headers: {},
    });
    expect(res).toBeNull();
    expect(err?.message).toContain('accessToken or clientSecret');
  });
});

describe('TiketHttpClient interceptors', () => {
  it('request & response interceptors are called in order', async () => {
    const adapter = new MockAdapter();
    adapter.responses.push({ status: 200, data: { ok: true }, headers: { h: '1' } });
    const { client } = makeClient({ accessToken: 't' }, adapter);
    const order: string[] = [];
    client.interceptors.request.use((cfg: any) => {
      order.push('req1');
      return { ...cfg, headers: { ...cfg.headers, 'X-1': 'a' } };
    });
    client.interceptors.request.use((cfg: any) => {
      order.push('req2');
      return { ...cfg, headers: { ...cfg.headers, 'X-2': 'b' } };
    });
    client.interceptors.response.use((res: any) => {
      order.push('res1');
      return { ...res, headers: { ...res.headers, r1: 'yes' } };
    });
    client.interceptors.response.use((res: any) => {
      order.push('res2');
      return { ...res, headers: { ...res.headers, r2: 'yes' } };
    });

    const [res, err] = await client.request({
      method: 'GET',
      url: 'https://api.test/x',
      headers: {},
      auth: false,
    });
    expect(err).toBeNull();
    expect(adapter.calls[0].headers['X-1']).toBe('a');
    expect(adapter.calls[0].headers['X-2']).toBe('b');
    expect(res?.headers.r1).toBe('yes');
    expect(res?.headers.r2).toBe('yes');
    expect(order).toEqual(['req1', 'req2', 'res1', 'res2']);
  });
});

describe('TiketHttpClient.request error handling / toError', () => {
  it.each([
    {
      name: 'adapter throw TiketApiError => passthrough',
      thrown: new TiketApiError('direct', 418, { x: 1 }),
      expectStatus: 418,
      expectMessage: 'direct',
    },
    {
      name: 'adapter throws axios-like error with response.status and body.message',
      thrown: { message: 'ignored', response: { status: 400, data: { message: 'bad req' } } },
      expectStatus: 400,
      expectMessage: 'bad req',
    },
    {
      name: 'adapter throws axios-like error with response.status but no body.message',
      thrown: { message: 'fallback msg', response: { status: 503, data: { nope: true } } },
      expectStatus: 503,
      expectMessage: 'fallback msg',
    },
    {
      name: 'adapter throws axios-like error with response.status but no message at all',
      thrown: { response: { status: 502, data: 'plain' } },
      expectStatus: 502,
      expectMessage: 'HTTP 502',
    },
    {
      name: 'adapter throws object with message',
      thrown: { message: 'plain obj' },
      expectStatus: 0,
      expectMessage: 'plain obj',
    },
    {
      name: 'adapter throw string',
      thrown: 'string err',
      expectStatus: 0,
      expectMessage: 'string err',
    },
  ])('$name', async ({ thrown, expectStatus, expectMessage }) => {
    const adapter = new MockAdapter();
    adapter.request = async () => {
      throw thrown;
    };
    const { client } = makeClient({ accessToken: 't' }, adapter);
    const [res, err] = await client.request({
      method: 'GET',
      url: 'https://api.test/x',
      headers: {},
      auth: false,
    });
    expect(res).toBeNull();
    expect(err).toBeInstanceOf(TiketApiError);
    expect(err?.status).toBe(expectStatus);
    expect(err?.message).toBe(expectMessage);
    expect(logger.debug).toHaveBeenCalled();
  });
});

describe('TiketHttpClient convenience methods & requestRaw/requestEnvelope', () => {
  it.each([
    {
      name: 'get success',
      call: (c: TiketHttpClient) => c.get<{ a: number }>('/api', '/foo', { q: 1 }),
      expectMethod: 'GET',
      expectUrl: 'https://api.test/api/foo',
      expectBody: undefined,
      expectParams: { q: 1 },
      response: { status: 200, data: { a: 1 }, headers: {} },
      expectResult: [{ a: 1 }, null],
    },
    {
      name: 'post success with body & query',
      call: (c: TiketHttpClient) => c.post<{ id: number }>('/api', '/foo', { b: 2 }, { q: 'x' }),
      expectMethod: 'POST',
      expectUrl: 'https://api.test/api/foo',
      expectBody: { b: 2 },
      expectParams: { q: 'x' },
      response: { status: 200, data: { id: 1 }, headers: {} },
      expectResult: [{ id: 1 }, null],
    },
    {
      name: 'put success',
      call: (c: TiketHttpClient) => c.put<{ ok: boolean }>('/api', '/foo', { x: 1 }),
      expectMethod: 'PUT',
      expectUrl: 'https://api.test/api/foo',
      expectBody: { x: 1 },
      expectParams: undefined,
      response: { status: 200, data: { ok: true }, headers: {} },
      expectResult: [{ ok: true }, null],
    },
    {
      name: 'patch success',
      call: (c: TiketHttpClient) => c.patch<{ ok: boolean }>('/api', '/foo', { x: 1 }),
      expectMethod: 'PATCH',
      expectUrl: 'https://api.test/api/foo',
      expectBody: { x: 1 },
      expectParams: undefined,
      response: { status: 200, data: { ok: true }, headers: {} },
      expectResult: [{ ok: true }, null],
    },
    {
      name: 'delete success',
      call: (c: TiketHttpClient) => c.delete<{ ok: boolean }>('/api', '/foo', { x: 1 }),
      expectMethod: 'DELETE',
      expectUrl: 'https://api.test/api/foo',
      expectBody: { x: 1 },
      expectParams: undefined,
      response: { status: 200, data: { ok: true }, headers: {} },
      expectResult: [{ ok: true }, null],
    },
  ])(
    '$name',
    async ({ call, expectMethod, expectUrl, expectBody, expectParams, response, expectResult }) => {
      const adapter = new MockAdapter();
      adapter.responses.push(response as any);
      const { client } = makeClient({ accessToken: 'tok' }, adapter);
      const r = await call(client);
      expect(r).toEqual(expectResult);
      expect(adapter.calls[0].method).toBe(expectMethod);
      expect(adapter.calls[0].url).toBe(expectUrl);
      expect(adapter.calls[0].data).toEqual(expectBody);
      expect(adapter.calls[0].params).toEqual(expectParams);
      expect(adapter.calls[0].headers.Authorization).toBe('Bearer tok');
    },
  );

  it.each([
    {
      name: 'non-2xx with body.message',
      response: { status: 400, data: { message: 'Bad Request', code: 'BAD' }, headers: {} },
      expectMessage: 'Bad Request',
      expectStatus: 400,
    },
    {
      name: 'non-2xx without body.message',
      response: { status: 500, data: 'oops', headers: {} },
      expectMessage: 'HTTP 500',
      expectStatus: 500,
    },
  ])('$name', async ({ response, expectMessage, expectStatus }) => {
    const adapter = new MockAdapter();
    adapter.responses.push(response as any);
    const { client } = makeClient({ accessToken: 'tok' }, adapter);
    const [data, err] = await client.get('/api', '/x');
    expect(data).toBeNull();
    expect(err?.message).toBe(expectMessage);
    expect(err?.status).toBe(expectStatus);
  });

  it('2xx with undefined data returns empty object', async () => {
    const adapter = new MockAdapter();
    adapter.responses.push({ status: 200, data: undefined, headers: {} });
    const { client } = makeClient({ accessToken: 'tok' }, adapter);
    const [data, err] = await client.get('/api', '/x');
    expect(err).toBeNull();
    expect(data).toEqual({});
  });

  it('401 retries once when clientSecret exists and token is not static', async () => {
    const adapter = new MockAdapter();
    // initial auth/generate
    adapter.responses.push({
      status: 200,
      data: { data: { authorizationToken: 'old' } },
      headers: {},
    });
    // first actual request -> 401
    adapter.responses.push({ status: 401, data: { message: 'unauth' }, headers: {} });
    // refresh auth/generate
    adapter.responses.push({
      status: 200,
      data: { data: { authorizationToken: 'new' } },
      headers: {},
    });
    // retry actual request -> success
    adapter.responses.push({ status: 200, data: { ok: true }, headers: {} });

    const { client } = makeClient({ accessToken: undefined, clientSecret: 'sec' }, adapter);
    const [data, err] = await client.get('/api', '/foo');
    expect(err).toBeNull();
    expect(data).toEqual({ ok: true });
    // calls: auth, first request, refresh auth, retry request
    expect(adapter.calls).toHaveLength(4);
    expect(adapter.calls[0].url).toContain('/auth/generate');
    expect(adapter.calls[1].headers.Authorization).toBe('Bearer old');
    expect(adapter.calls[2].url).toContain('/auth/generate');
    expect(adapter.calls[3].headers.Authorization).toBe('Bearer new');
  });

  it('401 does not retry when using static accessToken', async () => {
    const adapter = new MockAdapter();
    adapter.responses.push({ status: 401, data: { message: 'unauth' }, headers: {} });
    const { client } = makeClient({ accessToken: 'static', clientSecret: 'sec' }, adapter);
    const [data, err] = await client.get('/api', '/foo');
    expect(data).toBeNull();
    expect(err?.status).toBe(401);
    expect(adapter.calls).toHaveLength(1);
  });

  it('401 does not retry when clientSecret is missing', async () => {
    const adapter = new MockAdapter();
    adapter.responses.push({ status: 401, data: { message: 'unauth' }, headers: {} });
    const { client } = makeClient({ accessToken: 'static' }, adapter);
    const [data, err] = await client.get('/api', '/foo');
    expect(data).toBeNull();
    expect(err?.status).toBe(401);
    expect(adapter.calls).toHaveLength(1);
  });

  it('401 retries then still returns error if retry fails', async () => {
    const adapter = new MockAdapter();
    adapter.responses.push({
      status: 200,
      data: { data: { authorizationToken: 'old' } },
      headers: {},
    });
    adapter.responses.push({ status: 401, data: { message: 'unauth' }, headers: {} });
    adapter.responses.push({
      status: 200,
      data: { data: { authorizationToken: 'new' } },
      headers: {},
    });
    adapter.responses.push({ status: 500, data: { message: 'server err' }, headers: {} });
    const { client } = makeClient({ accessToken: undefined, clientSecret: 'sec' }, adapter);
    const [data, err] = await client.get('/api', '/foo');
    expect(data).toBeNull();
    expect(err?.status).toBe(500);
    expect(err?.message).toBe('server err');
  });
});

describe('TiketHttpClient.toError edge cases', () => {
  it.each([
    { name: 'throw null', thrown: null, expectMessage: 'null', expectStatus: 0 },
    { name: 'throw undefined', thrown: undefined, expectMessage: 'undefined', expectStatus: 0 },
    {
      name: 'object without message and without response.status',
      thrown: { foo: 'bar' },
      expectMessage: '[object Object]',
      expectStatus: 0,
    },
    {
      name: 'object with response but undefined status',
      thrown: { response: { data: 'x' }, message: '' },
      expectMessage: '[object Object]',
      expectStatus: 0,
    },
  ])('$name', async ({ thrown, expectMessage, expectStatus }) => {
    const adapter = new MockAdapter();
    adapter.request = async () => {
      throw thrown;
    };
    const { client } = makeClient({ accessToken: 't' }, adapter);
    const [res, err] = await client.request({
      method: 'GET',
      url: 'https://api.test/x',
      headers: {},
      auth: false,
    });
    expect(res).toBeNull();
    expect(err?.status).toBe(expectStatus);
    expect(err?.message).toBe(expectMessage);
  });
});
