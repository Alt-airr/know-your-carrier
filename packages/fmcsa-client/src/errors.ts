export type TFmcsaErrorCode = 'identifier' | 'not-found' | 'auth' | 'unavailable' | 'response';

/** Base class so a caller can branch on `code` instead of parsing messages. */
export class FmcsaError extends Error {
  readonly code: TFmcsaErrorCode;

  constructor(code: TFmcsaErrorCode, message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = new.target.name;
    this.code = code;
  }
}

/** The input cannot denote a carrier; no request was made. */
export class FmcsaIdentifierError extends FmcsaError {
  constructor(message: string) {
    super('identifier', message);
  }
}

export class FmcsaNotFoundError extends FmcsaError {
  constructor(message: string) {
    super('not-found', message);
  }
}

/** The webkey is missing, wrong, or rejected — a configuration fault, not a user one. */
export class FmcsaAuthError extends FmcsaError {
  constructor(message: string, options?: { cause?: unknown }) {
    super('auth', message, options);
  }
}

export class FmcsaUnavailableError extends FmcsaError {
  constructor(message: string, options?: { cause?: unknown }) {
    super('unavailable', message, options);
  }
}

/** A 2xx answer whose body is not the documented shape. */
export class FmcsaResponseError extends FmcsaError {
  constructor(message: string, options?: { cause?: unknown }) {
    super('response', message, options);
  }
}
