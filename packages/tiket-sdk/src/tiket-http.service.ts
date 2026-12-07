import { randomUUID } from 'node:crypto';
import { FetchHttpAdapter } from '@aldok10/tiket-sdk/tiket.adapters';
import { TIKET_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import {
  noopLogger,
  type TiketAuthData,
  type TiketHttpAdapter,
  type TiketLogger,
  type TiketModuleOptions,
  type TiketRequestConfig,
  TiketRequestIdentity,
  type TiketResponse,
  type TiketTransportResponse,
} from '@aldok10/tiket-sdk/tiket.interfaces';

type TiketErrorBody = {
  code?: unknown;
  error?: { code?: unknown; detail?: unknown };
  message?: unknown;
};

function resolveErrorMessage(body: unknown, fallback: string): string {
  if (typeof body === 'object' && body && 'message' in (body as Record<string, unknown>)) {
    return String((body as TiketErrorBody).message);
  }

  return fallback;
}

export class DefaultTiketRequestIdentity extends TiketRequestIdentity {
  private static readonly MS_PER_SECOND = 1000;

  requestId(): string {
    return randomUUID();
  }
  timestamp(): string {
    return String(Math.floor(Date.now() / DefaultTiketRequestIdentity.MS_PER_SECOND));
  }
}

export type TiketResult<T> = [T, null] | [null, TiketApiError];

export class TiketApiError extends Error {
  static readonly NO_HTTP_STATUS = 0;
  static readonly HTTP_OK = 200;
  static readonly HTTP_MULTIPLE_CHOICES = 300;
  static readonly HTTP_BAD_REQUEST = 400;
  static readonly HTTP_UNAUTHORIZED = 401;
  static readonly HTTP_FORBIDDEN = 403;
  static readonly HTTP_NOT_FOUND = 404;
  static readonly HTTP_INTERNAL_SERVER_ERROR = 500;

  readonly code?: string;
  readonly detail?: string;

  constructor(
    message: string,
    public readonly status: number,
    public readonly body: unknown,
  ) {
    super(message);
    this.name = 'TiketApiError';
    let b: TiketErrorBody | undefined;

    if (body && typeof body === 'object') {
      b = body as TiketErrorBody;
    }

    const code = b?.error?.code ?? b?.code;
    const detail = b?.error?.detail;
    if (code !== undefined) {
      this.code = String(code);
    }

    if (detail !== undefined) {
      this.detail = String(detail);
    }
  }

  get isBadRequest(): boolean {
    return this.status === TiketApiError.HTTP_BAD_REQUEST;
  }

  get isUnauthorized(): boolean {
    return this.status === TiketApiError.HTTP_UNAUTHORIZED;
  }

  get isForbidden(): boolean {
    return this.status === TiketApiError.HTTP_FORBIDDEN;
  }

  get isNotFound(): boolean {
    return this.status === TiketApiError.HTTP_NOT_FOUND;
  }

  get isClientError(): boolean {
    return (
      this.status >= TiketApiError.HTTP_BAD_REQUEST &&
      this.status < TiketApiError.HTTP_INTERNAL_SERVER_ERROR
    );
  }

  get isServerError(): boolean {
    return this.status >= TiketApiError.HTTP_INTERNAL_SERVER_ERROR;
  }
}

export type TiketRequestInterceptor = (
  config: TiketRequestConfig,
) => TiketRequestConfig | Promise<TiketRequestConfig>;

export type TiketResponseInterceptor = <T>(
  response: TiketTransportResponse<T>,
) => TiketTransportResponse<T> | Promise<TiketTransportResponse<T>>;

/**
 * Abstract class token (class-interface) to simplify mocking/overriding.
 * Inject with `TiketHttpService`, provide the default implementation via `TiketModule`.
 */
export abstract class TiketHttpService {
  abstract readonly interceptors: {
    request: { use: (fn: TiketRequestInterceptor) => void; handlers: TiketRequestInterceptor[] };
    response: { use: (fn: TiketResponseInterceptor) => void; handlers: TiketResponseInterceptor[] };
  };

  abstract getAccessToken(): Promise<TiketResult<string>>;
  abstract setAccessToken(token: string): void;
  abstract request<T>(
    config: TiketRequestConfig & { auth?: boolean },
  ): Promise<TiketResult<TiketTransportResponse<T>>>;
  abstract get<T>(
    prefix: string,
    path: string,
    query?: Record<string, unknown>,
  ): Promise<TiketResult<T>>;
  abstract post<T>(
    prefix: string,
    path: string,
    body?: unknown,
    query?: Record<string, unknown>,
  ): Promise<TiketResult<T>>;
  abstract put<T>(prefix: string, path: string, body?: unknown): Promise<TiketResult<T>>;
  abstract patch<T>(prefix: string, path: string, body?: unknown): Promise<TiketResult<T>>;
  abstract delete<T>(prefix: string, path: string, body?: unknown): Promise<TiketResult<T>>;
}

export class TiketHttpClient extends TiketHttpService {
  private static readonly DEFAULT_TIMEOUT_MS = 30_000;

  private readonly apiHost: string;
  private readonly adapter: TiketHttpAdapter;
  private readonly logger: TiketLogger;
  private readonly identity: TiketRequestIdentity;
  private token: string | null;

  readonly interceptors = {
    request: {
      handlers: [] as TiketRequestInterceptor[],
      use: (fn: TiketRequestInterceptor): void => {
        this.interceptors.request.handlers.push(fn);
      },
    },
    response: {
      handlers: [] as TiketResponseInterceptor[],
      use: (fn: TiketResponseInterceptor): void => {
        this.interceptors.response.handlers.push(fn);
      },
    },
  };

  constructor(private readonly options: TiketModuleOptions) {
    super();
    this.apiHost = options.apiHost.replace(/\/+$/, '');
    this.token = options.accessToken ?? null;
    this.logger = options.logger ?? noopLogger;
    this.adapter = options.adapter ?? new FetchHttpAdapter(this.logger);
    this.identity = options.identity ?? new DefaultTiketRequestIdentity();

    // Default request interceptor: inject required Tiket headers (can be overridden by caller/interceptors).
    this.interceptors.request.use((config) => {
      const defaults: Record<string, string> = {
        'Content-Type': 'application/json',
        'X-Client-ID': this.options.clientId,
        'X-Request-ID': this.identity.requestId(),
        'X-Timestamp': this.identity.timestamp(),
      };
      if (this.options.corporateId) {
        defaults['X-Corporate-ID'] = this.options.corporateId;
      }
      return { ...config, headers: { ...defaults, ...config.headers } };
    });
  }

  /** Returns the configured static token or generates one via /api/auth/generate. */
  override async getAccessToken(): Promise<TiketResult<string>> {
    if (this.token) {
      return [this.token, null];
    }
    if (!this.options.clientSecret) {
      return [
        null,
        new TiketApiError(
          'Tiket SDK: accessToken or clientSecret must be provided to authenticate',
          TiketApiError.NO_HTTP_STATUS,
          null,
        ),
      ];
    }

    const [res, err] = await this.auth();
    if (err) {
      return [null, err];
    }

    const token = res.data?.authorizationToken;
    if (!token) {
      return [
        null,
        new TiketApiError(
          'Tiket SDK: auth/generate did not return authorizationToken',
          TiketApiError.HTTP_OK,
          res,
        ),
      ];
    }

    this.token = token;
    return [token, null];
  }

  private async auth(): Promise<TiketResult<TiketResponse<TiketAuthData>>> {
    return this.requestRaw<TiketResponse<TiketAuthData>>({
      method: 'POST',
      prefix: TIKET_API_PREFIX,
      path: '/auth/generate',
      body: {
        clientId: this.options.clientId,
        clientSecret: this.options.clientSecret,
      },
      auth: false,
    });
  }

  /** Force-set/refresh the bearer token (useful when you manage tokens externally). */
  override setAccessToken(token: string): void {
    this.token = token;
  }

  /** Low-level request (axios-like config). Adds auth header by default unless auth:false. */
  override async request<T>(
    config: TiketRequestConfig & { auth?: boolean },
  ): Promise<TiketResult<TiketTransportResponse<T>>> {
    try {
      let req: TiketRequestConfig = {
        ...config,
        headers: { ...config.headers },
        timeoutMs: config.timeoutMs ?? this.options.timeoutMs ?? TiketHttpClient.DEFAULT_TIMEOUT_MS,
      };

      let authResult: TiketResult<string> | null = null;
      if (config.auth !== false) {
        authResult = await this.getAccessToken();
      }

      if (authResult?.[1]) {
        return [null, authResult[1]];
      }
      if (authResult?.[0]) {
        req.headers.Authorization = `Bearer ${authResult[0]}`;
      }

      for (const fn of this.interceptors.request.handlers) {
        req = await fn(req);
      }

      let res = await this.adapter.request<T>(req);
      for (const fn of this.interceptors.response.handlers) {
        res = await fn(res);
      }

      return [res, null];
    } catch (e: unknown) {
      const err = this.toError(e);

      this.logger.debug('tiket-sdk request error', {
        method: config.method,
        url: config.url,
        status: err.status,
        code: err.code,
        message: err.message,
      });

      return [null, err];
    }
  }

  override async get<T>(
    prefix: string,
    path: string,
    query?: Record<string, unknown>,
  ): Promise<TiketResult<T>> {
    return this.requestEnvelope<T>({ method: 'GET', prefix, path, query });
  }

  override async post<T>(
    prefix: string,
    path: string,
    body?: unknown,
    query?: Record<string, unknown>,
  ): Promise<TiketResult<T>> {
    return this.requestEnvelope<T>({ method: 'POST', prefix, path, body, query });
  }

  override async put<T>(prefix: string, path: string, body?: unknown): Promise<TiketResult<T>> {
    return this.requestEnvelope<T>({ method: 'PUT', prefix, path, body });
  }

  override async patch<T>(prefix: string, path: string, body?: unknown): Promise<TiketResult<T>> {
    return this.requestEnvelope<T>({ method: 'PATCH', prefix, path, body });
  }

  override async delete<T>(prefix: string, path: string, body?: unknown): Promise<TiketResult<T>> {
    return this.requestEnvelope<T>({ method: 'DELETE', prefix, path, body });
  }

  private async requestEnvelope<T>(params: {
    method: TiketRequestConfig['method'];
    prefix: string;
    path: string;
    body?: unknown;
    query?: Record<string, unknown>;
  }): Promise<TiketResult<T>> {
    const [res, err] = await this.requestRaw<T>({ ...params, auth: true });
    if (!err) {
      return [res, null];
    }

    // 401: regenerate token once when using clientSecret (covers expired token).
    if (err.isUnauthorized && this.options.clientSecret && !this.options.accessToken) {
      this.logger.debug('tiket-sdk 401 unauthorized, regenerating token and retrying once', {
        method: params.method,
        path: params.path,
      });
      this.token = null;
      return this.requestRaw<T>({ ...params, auth: true });
    }

    return [null, err];
  }

  private async requestRaw<T>(params: {
    method: TiketRequestConfig['method'];
    prefix: string;
    path: string;
    body?: unknown;
    query?: Record<string, unknown>;
    headers?: Record<string, string>;
    auth: boolean;
  }): Promise<TiketResult<T>> {
    const [res, err] = await this.request<T>({
      method: params.method,
      url: this.apiHost + params.prefix + params.path,
      headers: params.headers ?? {},
      params: params.query,
      data: params.body,
      auth: params.auth,
    });

    if (err) {
      return [null, err];
    }

    if (res.status >= TiketApiError.HTTP_OK && res.status < TiketApiError.HTTP_MULTIPLE_CHOICES) {
      return [(res.data ?? {}) as T, null];
    }

    const body = res.data;
    const msg = resolveErrorMessage(body, `HTTP ${res.status}`);

    return [null, new TiketApiError(msg, res.status, body)];
  }

  private toError(e: unknown): TiketApiError {
    if (e instanceof TiketApiError) {
      return e;
    }
    if (!e || typeof e !== 'object') {
      return new TiketApiError(String(e), TiketApiError.NO_HTTP_STATUS, e);
    }

    const any = e as {
      message?: unknown;
      status?: unknown;
      response?: { status?: unknown; data?: unknown };
    };

    if (any.response?.status !== undefined) {
      const status = Number(any.response.status);
      const body = any.response.data;
      const msg = resolveErrorMessage(body, String(any.message ?? `HTTP ${status}`));

      return new TiketApiError(msg, status, body);
    }

    if (any.message) {
      return new TiketApiError(String(any.message), TiketApiError.NO_HTTP_STATUS, e);
    }

    return new TiketApiError(String(e), TiketApiError.NO_HTTP_STATUS, e);
  }
}
