import {
  type AxiosLike,
  noopLogger,
  TiketHttpAdapter,
  type TiketLogger,
  type TiketRequestConfig,
  type TiketTransportResponse,
} from '@aldok10/tiket-sdk/tiket.interfaces';

export class FetchHttpAdapter extends TiketHttpAdapter {
  private static readonly DEFAULT_TIMEOUT_MS = 30_000;

  constructor(private readonly logger: TiketLogger = noopLogger) {
    super();
  }

  async request<T = unknown>(config: TiketRequestConfig): Promise<TiketTransportResponse<T>> {
    const url = new URL(config.url);

    for (const [k, v] of Object.entries(config.params ?? {})) {
      if (v === undefined || v === null) {
        continue;
      }

      url.searchParams.set(k, String(v));
    }

    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(),
      config.timeoutMs ?? FetchHttpAdapter.DEFAULT_TIMEOUT_MS,
    );

    let res: Response;
    try {
      let body: string | undefined;
      if (config.data !== undefined) {
        body = JSON.stringify(config.data);
      }

      res = await fetch(url, {
        method: config.method,
        headers: config.headers,
        body,
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }

    const text = await res.text();
    let data: unknown = undefined;

    if (text) {
      try {
        data = JSON.parse(text);
      } catch (_e: unknown) {
        data = text;
        this.logger.debug('tiket-sdk fetch adapter: response is not JSON, keeping raw text', {
          url: String(url),
          status: res.status,
        });
      }
    }

    const headers: Record<string, string> = {};
    res.headers.forEach((value, key) => {
      headers[key] = value;
    });

    return { status: res.status, data: data as T, headers };
  }
}

/** Wrap an axios instance (or axios-like client) as a TiketHttpAdapter. */
export class AxiosHttpAdapter extends TiketHttpAdapter {
  constructor(
    private readonly axios: AxiosLike,
    private readonly logger: TiketLogger = noopLogger,
  ) {
    super();
  }

  async request<T = unknown>(config: TiketRequestConfig): Promise<TiketTransportResponse<T>> {
    try {
      const res = await this.axios.request<T>({
        method: config.method,
        url: config.url,
        headers: config.headers,
        params: config.params,
        data: config.data,
        timeout: config.timeoutMs,
      });

      return this.normalize<T>(res.status, res.data, res.headers);
    } catch (err: unknown) {
      // Normalize axios-style error.response so TiketHttpClient can throw TiketApiError consistently.
      const maybe = err as {
        response?: { status?: number; data?: T; headers?: Record<string, unknown> };
      };

      if (maybe?.response?.status !== undefined) {
        this.logger.debug('tiket-sdk axios adapter: normalized error response', {
          url: config.url,
          status: maybe.response.status,
        });

        return this.normalize<T>(
          maybe.response.status,
          maybe.response.data as T,
          maybe.response.headers,
        );
      }

      let message = String(err);
      if (err instanceof Error) {
        message = err.message;
      }

      this.logger.debug('tiket-sdk axios adapter: request threw without response', {
        url: config.url,
        message,
      });

      throw err;
    }
  }

  private normalize<T>(
    status: number,
    data: T,
    headers?: Record<string, unknown>,
  ): TiketTransportResponse<T> {
    const out: Record<string, string> = {};

    if (!headers) {
      return { status, data, headers: out };
    }

    for (const [k, v] of Object.entries(headers)) {
      if (v === undefined) {
        continue;
      }

      out[k] = String(v);
    }

    return { status, data, headers: out };
  }
}
