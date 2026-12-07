import type { ModuleMetadata, Type } from '@nestjs/common';

export type TiketHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface TiketRequestConfig {
  method: TiketHttpMethod;
  url: string;
  headers: Record<string, string>;
  params?: Record<string, unknown>;
  data?: unknown;
  timeoutMs?: number;
}

export interface TiketTransportResponse<T = unknown> {
  status: number;
  data: T;
  headers: Record<string, string>;
}

/** Transport adapter contract (class-interface). Implement to use axios/other HTTP client. */
export abstract class TiketHttpAdapter {
  abstract request<T = unknown>(config: TiketRequestConfig): Promise<TiketTransportResponse<T>>;
}

/** Minimal axios-like shape accepted by AxiosHttpAdapter. */
export interface AxiosLike {
  request<T = unknown>(config: {
    method?: string;
    url?: string;
    headers?: Record<string, string>;
    params?: Record<string, unknown>;
    data?: unknown;
    timeout?: number;
  }): Promise<{ status: number; data: T; headers?: Record<string, unknown> }>;
}

/** Request ID/timestamp generator abstraction for easy mocking in tests. */
export abstract class TiketRequestIdentity {
  abstract requestId(): string;
  abstract timestamp(): string;
}

/** Universal logger interface (compatible with console/pino/winston-like). */
export interface TiketLogger {
  debug(message: string, meta?: Record<string, unknown>): void;
  info(message: string, meta?: Record<string, unknown>): void;
  warn(message: string, meta?: Record<string, unknown>): void;
  error(message: string, meta?: Record<string, unknown>): void;
}

/** Default no-op logger. */
export const noopLogger: TiketLogger = {
  debug: () => {},
  info: () => {},
  warn: () => {},
  error: () => {},
};
export interface TiketModuleOptions {
  /** Base host, e.g. "https://corporate-sandbox.tiket.com" (no trailing slash). */
  apiHost: string;
  /** Client ID issued by Tiket Corporate. Sent as X-Client-ID header. */
  clientId: string;
  /** Corporate ID. Sent as X-Corporate-ID header when provided. */
  corporateId?: string;
  /** Client secret. Required for automatic token generation via /api/auth/generate. */
  clientSecret?: string;
  /** Static bearer token. If set, automatic token generation is skipped. */
  accessToken?: string;
  /** Request timeout in milliseconds. Default: 30000. */
  timeoutMs?: number;
  /** Custom transport adapter (axios/other). Default: built-in fetch adapter. */
  adapter?: TiketHttpAdapter;
  /** Optional logger (debug/error tracing). Default: no-op. */
  logger?: TiketLogger;
  /** Optional request identity generator (X-Request-ID / X-Timestamp). Default: crypto randomUUID + Date.now. */
  identity?: TiketRequestIdentity;
}

export interface TiketModuleAsyncOptions extends Pick<ModuleMetadata, 'imports'> {
  // biome-ignore lint/suspicious/noExplicitAny: matches NestJS provider inject/factory signature
  inject?: any[];
  // biome-ignore lint/suspicious/noExplicitAny: matches NestJS provider inject/factory signature
  useFactory?: (...args: any[]) => Promise<TiketModuleOptions> | TiketModuleOptions;
  useClass?: Type<TiketOptionsFactory>;
  useExisting?: Type<TiketOptionsFactory>;
}

export interface TiketOptionsFactory {
  createTiketOptions(): Promise<TiketModuleOptions> | TiketModuleOptions;
}

/** Standard API envelope returned by Tiket Corporate API. */
export interface TiketResponse<T = unknown> {
  success: boolean;
  code?: string;
  message?: string;
  data?: T;
  error?: { code?: string; detail?: string };
}

export interface TiketAuthData {
  authorizationToken: string;
}
