import { ENV } from '@/config/env';

export class HttpError extends Error {
  readonly status: number;

  readonly body: unknown;

  constructor(status: number, body: unknown) {
    super(`HTTP ${status}`);
    this.name = 'HttpError';
    this.status = status;
    this.body = body;
  }
}

interface IRequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
}

/** The single HTTP client. Feature code never calls fetch directly. */
export const http = async <T>(path: string, options: IRequestOptions = {}): Promise<T> => {
  const { method = 'GET', body, signal } = options;

  const response = await fetch(`${ENV.API_URL}${path}`, {
    method,
    signal,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    throw new HttpError(response.status, payload);
  }

  return payload as T;
};
