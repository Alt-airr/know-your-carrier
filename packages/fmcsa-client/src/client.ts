import {
  FmcsaAuthError,
  FmcsaError,
  FmcsaNotFoundError,
  FmcsaResponseError,
  FmcsaUnavailableError,
} from './errors';
import { parseCarrierIdentifier } from './identifier';
import { normalizeCarrier } from './normalize';
import { carrierEnvelopeSchema } from './schemas';
import type { TCarrierEnvelope, TRawCarrier } from './schemas';
import type { ICarrierIdentifier, INormalizedCarrier } from './types';

export const FMCSA_BASE_URL = 'https://mobile.fmcsa.dot.gov/qc/services';

const DEFAULT_TIMEOUT_MS = 10_000;

export interface IFmcsaResponseLike {
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
}

/** Exactly as much of `fetch` as this client uses, so tests can stub it in one line. */
export type TFetchLike = (
  url: string,
  init?: { signal?: AbortSignal },
) => Promise<IFmcsaResponseLike>;

export interface IFmcsaClientOptions {
  webKey: string;
  baseUrl?: string;
  fetchFn?: TFetchLike;
  timeoutMs?: number;
}

const toCarrierList = (content: TCarrierEnvelope['content']): TRawCarrier[] => {
  if (content === null || content === undefined) {
    return [];
  }

  return (Array.isArray(content) ? content : [content]).map((wrapper) => wrapper.carrier);
};

/**
 * Read-only client for the public QCMobile API. A missing webkey is not rejected here:
 * what an unconfigured deployment should do is the caller's decision, not the library's.
 */
export class FmcsaClient {
  private readonly webKey: string;

  private readonly baseUrl: string;

  private readonly fetchFn: TFetchLike;

  private readonly timeoutMs: number;

  constructor(options: IFmcsaClientOptions) {
    this.webKey = options.webKey;
    this.baseUrl = (options.baseUrl ?? FMCSA_BASE_URL).replace(/\/+$/, '');
    this.fetchFn = options.fetchFn ?? (globalThis.fetch as unknown as TFetchLike);
    this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  }

  /** `async` on purpose: a bad identifier rejects the promise instead of throwing at the call site. */
  async getCarrier(input: string | ICarrierIdentifier): Promise<INormalizedCarrier> {
    const identifier = typeof input === 'string' ? parseCarrierIdentifier(input) : input;

    return identifier.type === 'MC'
      ? this.getCarrierByDocketNumber(identifier.value)
      : this.getCarrierByDotNumber(identifier.value);
  }

  async getCarrierByDotNumber(dotNumber: string): Promise<INormalizedCarrier> {
    const label = `DOT ${dotNumber}`;
    const envelope = await this.request(`/carriers/${encodeURIComponent(dotNumber)}`, label);

    return normalizeCarrier(this.resolveSingle(envelope, label), {
      retrievedAt: envelope.retrievalDate,
    });
  }

  async getCarrierByDocketNumber(docketNumber: string): Promise<INormalizedCarrier> {
    const label = `MC-${docketNumber}`;
    const envelope = await this.request(
      `/carriers/docket-number/${encodeURIComponent(docketNumber)}`,
      label,
    );

    return normalizeCarrier(this.resolveSingle(envelope, label), {
      docketNumber,
      retrievedAt: envelope.retrievalDate,
    });
  }

  private resolveSingle(envelope: TCarrierEnvelope, label: string): TRawCarrier {
    const carriers = toCarrierList(envelope.content);
    const [carrier] = carriers;

    if (carrier === undefined) {
      throw new FmcsaNotFoundError(`FMCSA has no record for ${label}`);
    }

    if (carriers.length > 1) {
      throw new FmcsaNotFoundError(
        `${label} matches ${carriers.length} carriers upstream; it cannot identify one company`,
      );
    }

    return carrier;
  }

  private async request(path: string, label: string): Promise<TCarrierEnvelope> {
    const url = `${this.baseUrl}${path}?webKey=${encodeURIComponent(this.webKey)}`;

    let response: IFmcsaResponseLike;

    try {
      response = await this.fetchFn(url, { signal: AbortSignal.timeout(this.timeoutMs) });
    } catch (cause) {
      throw new FmcsaUnavailableError('FMCSA could not be reached', { cause });
    }

    if (!response.ok) {
      throw this.toHttpError(response.status, label);
    }

    let payload: unknown;

    try {
      payload = await response.json();
    } catch (cause) {
      throw new FmcsaResponseError('FMCSA answered with a body that is not JSON', { cause });
    }

    const parsed = carrierEnvelopeSchema.safeParse(payload);

    if (!parsed.success) {
      throw new FmcsaResponseError('FMCSA answered with an unexpected payload shape', {
        cause: parsed.error,
      });
    }

    return parsed.data;
  }

  private toHttpError(status: number, label: string): FmcsaError {
    if (status === 401 || status === 403) {
      return new FmcsaAuthError('FMCSA rejected the webkey');
    }

    if (status === 404) {
      return new FmcsaNotFoundError(`FMCSA has no record for ${label}`);
    }

    if (status >= 500) {
      return new FmcsaUnavailableError(`FMCSA answered ${status}`);
    }

    return new FmcsaResponseError(`FMCSA answered an unexpected ${status}`);
  }
}
