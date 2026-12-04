import { FmcsaIdentifierError } from './errors';
import type { ICarrierIdentifier, TCarrierIdentifierType } from './types';

/** FMCSA has not issued a DOT number this long, and will not before the format changes. */
const MAX_DIGITS: Record<TCarrierIdentifierType, number> = {
  DOT: 8,
  MC: 7,
};

const PREFIX_PATTERN = /^(USDOT|DOT|MC)[\s-]*/;

const DIGITS_PATTERN = /^\d+$/;

/**
 * Accepts what people actually type — `MC-123456`, `mc 123456`, `USDOT1234567`,
 * `000123456`, or bare digits — and refuses anything that cannot denote a carrier.
 */
export const parseCarrierIdentifier = (raw: string): ICarrierIdentifier => {
  const cleaned = raw.trim().toUpperCase();

  if (cleaned.length === 0) {
    throw new FmcsaIdentifierError('An MC or DOT number is required');
  }

  const prefix = PREFIX_PATTERN.exec(cleaned)?.[1];
  const type: TCarrierIdentifierType = prefix === 'MC' ? 'MC' : 'DOT';

  const digits = cleaned.replace(PREFIX_PATTERN, '').replace(/[\s-]/g, '');

  if (!DIGITS_PATTERN.test(digits)) {
    throw new FmcsaIdentifierError(
      `"${raw}" is not a carrier number; expected forms are 1234567, MC-123456 or USDOT 1234567`,
    );
  }

  const value = digits.replace(/^0+/, '');

  if (value.length === 0) {
    throw new FmcsaIdentifierError('A carrier number cannot be zero');
  }

  const maxDigits = MAX_DIGITS[type];

  if (value.length > maxDigits) {
    throw new FmcsaIdentifierError(
      `A ${type} number has at most ${maxDigits} digits; "${raw}" has ${value.length}`,
    );
  }

  return { type, value };
};

/** The canonical spelling used in URLs and in anything shown back to a user. */
export const formatCarrierIdentifier = (identifier: ICarrierIdentifier): string =>
  identifier.type === 'MC' ? `MC-${identifier.value}` : identifier.value;
