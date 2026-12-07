import { TIKET_API_PREFIX, TIKET_CORPORATE_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import {
  noopLogger,
  TiketHttpAdapter,
  TiketRequestIdentity,
} from '@aldok10/tiket-sdk/tiket.interfaces';
import { DefaultTiketRequestIdentity, TiketApiError } from '@aldok10/tiket-sdk/tiket-http.service';
import { describe, expect, it } from 'vitest';

describe('constants', () => {
  it.each([
    { name: 'TIKET_API_PREFIX', actual: TIKET_API_PREFIX, expected: '/api' },
    {
      name: 'TIKET_CORPORATE_API_PREFIX',
      actual: TIKET_CORPORATE_API_PREFIX,
      expected: '/tix-corporate-api',
    },
  ])('$name has the correct value', ({ actual, expected }) => {
    expect(actual).toBe(expected);
  });
});

describe('noopLogger', () => {
  it.each([
    { level: 'debug' as const },
    { level: 'info' as const },
    { level: 'warn' as const },
    { level: 'error' as const },
  ])('noopLogger.$level does not throw', ({ level }) => {
    expect(() => noopLogger[level]('msg', { a: 1 })).not.toThrow();
  });
});

describe('abstract contracts', () => {
  it.each([
    {
      name: 'TiketHttpAdapter can be extended',
      make: () => {
        class TestAdapter extends TiketHttpAdapter {
          async request<T>() {
            return { status: 200, data: {} as T, headers: {} };
          }
        }
        return new TestAdapter();
      },
    },
    {
      name: 'TiketRequestIdentity can be extended',
      make: () => {
        class TestId extends TiketRequestIdentity {
          requestId() {
            return 'id';
          }
          timestamp() {
            return 'ts';
          }
        }
        return new TestId();
      },
    },
  ])('$name', async ({ make }) => {
    const obj = make();
    expect(obj).toBeTruthy();
  });
});

describe('DefaultTiketRequestIdentity', () => {
  it.each([
    {
      name: 'requestId returns a uuid-like string',
      fn: (id: DefaultTiketRequestIdentity) => id.requestId(),
      check: (v: string) => typeof v === 'string' && v.length > 10,
    },
    {
      name: 'timestamp returns a unix-seconds numeric string',
      fn: (id: DefaultTiketRequestIdentity) => id.timestamp(),
      check: (v: string) => /^\d+$/.test(v),
    },
  ])('$name', ({ fn, check }) => {
    const id = new DefaultTiketRequestIdentity();
    const v = fn(id);
    expect(check(v)).toBe(true);
  });
});

describe('TiketApiError', () => {
  type C = {
    name: string;
    message: string;
    status: number;
    body: unknown;
    expected: {
      message: string;
      status: number;
      code?: string;
      detail?: string;
      isBadRequest: boolean;
      isUnauthorized: boolean;
      isForbidden: boolean;
      isNotFound: boolean;
      isClientError: boolean;
      isServerError: boolean;
    };
  };
  const cases: C[] = [
    {
      name: 'body null',
      message: 'oops',
      status: 500,
      body: null,
      expected: {
        message: 'oops',
        status: 500,
        code: undefined,
        detail: undefined,
        isBadRequest: false,
        isUnauthorized: false,
        isForbidden: false,
        isNotFound: false,
        isClientError: false,
        isServerError: true,
      },
    },
    {
      name: 'status 400 with direct code',
      message: 'bad',
      status: 400,
      body: { code: 'BAD', message: 'bad' },
      expected: {
        message: 'bad',
        status: 400,
        code: 'BAD',
        detail: undefined,
        isBadRequest: true,
        isUnauthorized: false,
        isForbidden: false,
        isNotFound: false,
        isClientError: true,
        isServerError: false,
      },
    },
    {
      name: 'status 401 with nested error code/detail',
      message: 'unauth',
      status: 401,
      body: { error: { code: 'UNAUTH', detail: 'nope' } },
      expected: {
        message: 'unauth',
        status: 401,
        code: 'UNAUTH',
        detail: 'nope',
        isBadRequest: false,
        isUnauthorized: true,
        isForbidden: false,
        isNotFound: false,
        isClientError: true,
        isServerError: false,
      },
    },
    {
      name: 'status 403',
      message: 'forbidden',
      status: 403,
      body: { code: 403 },
      expected: {
        message: 'forbidden',
        status: 403,
        code: '403',
        detail: undefined,
        isBadRequest: false,
        isUnauthorized: false,
        isForbidden: true,
        isNotFound: false,
        isClientError: true,
        isServerError: false,
      },
    },
    {
      name: 'status 404',
      message: 'nf',
      status: 404,
      body: {},
      expected: {
        message: 'nf',
        status: 404,
        code: undefined,
        detail: undefined,
        isBadRequest: false,
        isUnauthorized: false,
        isForbidden: false,
        isNotFound: true,
        isClientError: true,
        isServerError: false,
      },
    },
    {
      name: 'status 0 (network)',
      message: 'net',
      status: 0,
      body: 'raw',
      expected: {
        message: 'net',
        status: 0,
        code: undefined,
        detail: undefined,
        isBadRequest: false,
        isUnauthorized: false,
        isForbidden: false,
        isNotFound: false,
        isClientError: false,
        isServerError: false,
      },
    },
    {
      name: 'error.code present but error.detail undefined',
      message: 'x',
      status: 422,
      body: { error: { code: 'E' } },
      expected: {
        message: 'x',
        status: 422,
        code: 'E',
        detail: undefined,
        isBadRequest: false,
        isUnauthorized: false,
        isForbidden: false,
        isNotFound: false,
        isClientError: true,
        isServerError: false,
      },
    },
  ];

  it.each(cases)('$name', ({ message, status, body, expected }) => {
    const err = new TiketApiError(message, status, body);
    expect(err.name).toBe('TiketApiError');
    expect(err.message).toBe(expected.message);
    expect(err.status).toBe(expected.status);
    expect(err.body).toBe(body);
    expect(err.code).toBe(expected.code);
    expect(err.detail).toBe(expected.detail);
    expect(err.isBadRequest).toBe(expected.isBadRequest);
    expect(err.isUnauthorized).toBe(expected.isUnauthorized);
    expect(err.isForbidden).toBe(expected.isForbidden);
    expect(err.isNotFound).toBe(expected.isNotFound);
    expect(err.isClientError).toBe(expected.isClientError);
    expect(err.isServerError).toBe(expected.isServerError);
  });
});
