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

export class DefaultTiketRequestIdentity extends TiketRequestIdentity {
  requestId(): string {
    return randomUUID();
  }
  timestamp(): string {
    return String(Math.floor(Date.now() / 1000));
  }
}

export type TiketResult<T> = [T, null] | [null, TiketApiError];

export class TiketApiError extends Error {
  readonly code?: string;
  readonly detail?: string;

  constructor(
    message: string,
    public readonly status: number,
    public readonly body: unknown,
  ) {
    super(message);
    this.name = 'TiketApiError';
    if (body && typeof body === 'object') {
      const b = body as {
        code?: unknown;
        error?: { code?: unknown; detail?: unknown };
        message?: unknown;
      };
      const code = b.error?.code ?? b.code;
      const detail = b.error?.detail;
      if (code !== undefined) this.code = String(code);
      if (detail !== undefined) this.detail = String(detail);
    }
  }

  get isBadRequest(): boolean {
    return this.status === 400;
  }
  get isUnauthorized(): boolean {
    return this.status === 401;
  }
  get isForbidden(): boolean {
    return this.status === 403;
  }
  get isNotFound(): boolean {
    return this.status === 404;
  }
  get isClientError(): boolean {
    return this.status >= 400 && this.status < 500;
  }
  get isServerError(): boolean {
    return this.status >= 500;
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
      if (this.options.corporateId) defaults['X-Corporate-ID'] = this.options.corporateId;
      return { ...config, headers: { ...defaults, ...config.headers } };
    });
  }

  /** Returns the configured static token or generates one via /api/auth/generate. */
  override async getAccessToken(): Promise<TiketResult<string>> {
    if (this.token) return [this.token, null];
    if (!this.options.clientSecret) {
      return [
        null,
        new TiketApiError(
          'Tiket SDK: accessToken or clientSecret must be provided to authenticate',
          0,
          null,
        ),
      ];
    }
    const [res, err] = await this.requestRaw<TiketResponse<TiketAuthData>>({
      method: 'POST',
      prefix: TIKET_API_PREFIX,
      path: '/auth/generate',
      body: {
        clientId: this.options.clientId,
        clientSecret: this.options.clientSecret,
      },
      auth: false,
    });
    if (err) return [null, err];
    const token = res.data?.authorizationToken;
    if (!token) {
      return [
        null,
        new TiketApiError('Tiket SDK: auth/generate did not return authorizationToken', 200, res),
      ];
    }
    this.token = token;
    return [token, null];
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
        timeoutMs: config.timeoutMs ?? this.options.timeoutMs ?? 30000,
      };
      if (config.auth !== false) {
        const [token, err] = await this.getAccessToken();
        if (err) return [null, err];
        req.headers.Authorization = `Bearer ${token}`;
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
    if (!err) return [res, null];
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
    if (err) return [null, err];
    if (res.status < 200 || res.status >= 300) {
      const body = res.data;
      const msg =
        typeof body === 'object' && body && 'message' in (body as Record<string, unknown>)
          ? String((body as { message?: unknown }).message)
          : `HTTP ${res.status}`;
      return [null, new TiketApiError(msg, res.status, body)];
    }
    return [(res.data ?? {}) as T, null];
  }
  private toError(e: unknown): TiketApiError {
    if (e instanceof TiketApiError) return e;
    if (e && typeof e === 'object') {
      const any = e as {
        message?: unknown;
        status?: unknown;
        response?: { status?: unknown; data?: unknown };
      };
      if (any.response?.status !== undefined) {
        const status = Number(any.response.status);
        const body = any.response.data;
        const msg =
          typeof body === 'object' && body && 'message' in (body as Record<string, unknown>)
            ? String((body as { message?: unknown }).message)
            : String(any.message ?? `HTTP ${status}`);
        return new TiketApiError(msg, status, body);
      }
      if (any.message) return new TiketApiError(String(any.message), 0, e);
    }
    return new TiketApiError(String(e), 0, e);
  }
}
