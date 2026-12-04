export { FmcsaClient, FMCSA_BASE_URL } from './client';
export type { IFmcsaClientOptions, IFmcsaResponseLike, TFetchLike } from './client';

export {
  FmcsaError,
  FmcsaIdentifierError,
  FmcsaNotFoundError,
  FmcsaAuthError,
  FmcsaUnavailableError,
  FmcsaResponseError,
} from './errors';
export type { TFmcsaErrorCode } from './errors';

export { parseCarrierIdentifier, formatCarrierIdentifier } from './identifier';

export { normalizeCarrier } from './normalize';
export type { INormalizeContext } from './normalize';

export { carrierEnvelopeSchema, rawCarrierSchema } from './schemas';
export type { TCarrierEnvelope, TRawCarrier } from './schemas';

export type {
  ICarrierAddress,
  ICarrierAuthority,
  ICarrierFleet,
  ICarrierIdentifier,
  ICarrierInsurance,
  ICarrierSafety,
  INormalizedCarrier,
  TAuthorityStatus,
  TCarrierIdentifierType,
  TOperatingStatus,
  TSafetyRating,
} from './types';
