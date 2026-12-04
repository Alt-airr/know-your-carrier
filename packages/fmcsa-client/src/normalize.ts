import type { TRawCarrier } from './schemas';
import type {
  INormalizedCarrier,
  TAuthorityStatus,
  TOperatingStatus,
  TSafetyRating,
} from './types';

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}/;

const EPOCH_MILLIS_PATTERN = /^\d{10,}$/;

const toText = (value: unknown): string | null => {
  if (value === null || value === undefined) {
    return null;
  }

  const text = String(value).trim();

  return text.length === 0 ? null : text;
};

const toNumber = (value: unknown): number | null => {
  const text = toText(value);

  if (text === null) {
    return null;
  }

  const parsed = Number(text.replace(/[$,]/g, ''));

  return Number.isFinite(parsed) ? parsed : null;
};

const toFlag = (value: unknown): boolean | null => {
  const text = toText(value)?.toUpperCase();

  if (text === 'Y' || text === 'YES' || text === 'TRUE') {
    return true;
  }

  if (text === 'N' || text === 'NO' || text === 'FALSE') {
    return false;
  }

  return null;
};

const pad = (value: number): string => String(value).padStart(2, '0');

/**
 * FMCSA mixes `2021-09-10`, epoch milliseconds, and `01-JUN-2020` in date fields.
 * Calendar dates are kept as calendar dates — parsing them through UTC would shift the
 * day for anyone running outside UTC.
 */
const toIsoDate = (value: unknown): string | null => {
  const text = toText(value);

  if (text === null) {
    return null;
  }

  if (ISO_DATE_PATTERN.test(text)) {
    return text.slice(0, 10);
  }

  if (EPOCH_MILLIS_PATTERN.test(text)) {
    return new Date(Number(text)).toISOString().slice(0, 10);
  }

  const parsed = new Date(text);

  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}`;
};

const toAuthorityStatus = (value: unknown): TAuthorityStatus => {
  switch (toText(value)?.toUpperCase()) {
    case 'A':
      return 'active';
    case 'I':
      return 'inactive';
    case 'N':
      return 'none';
    default:
      return 'unknown';
  }
};

const toOperatingStatus = (value: unknown): TOperatingStatus => {
  switch (toText(value)?.toUpperCase()) {
    case 'A':
      return 'active';
    case 'I':
      return 'inactive';
    default:
      return 'unknown';
  }
};

const toSafetyRating = (value: unknown): TSafetyRating => {
  switch (toText(value)?.toUpperCase()) {
    case 'S':
      return 'satisfactory';
    case 'C':
      return 'conditional';
    case 'U':
      return 'unsatisfactory';
    default:
      return null;
  }
};

export interface INormalizeContext {
  /** Known only when the lookup went through the docket endpoint. */
  docketNumber?: string | null;
  retrievedAt?: unknown;
}

export const normalizeCarrier = (
  raw: TRawCarrier,
  context: INormalizeContext = {},
): INormalizedCarrier => ({
  dotNumber: String(raw.dotNumber),
  docketNumber: toText(context.docketNumber),
  legalName: raw.legalName.trim(),
  dbaName: toText(raw.dbaName),
  ein: toText(raw.ein),
  isAllowedToOperate: toFlag(raw.allowedToOperate),
  operatingStatus: toOperatingStatus(raw.statusCode),
  outOfServiceDate: toIsoDate(raw.oosDate),
  authority: {
    common: toAuthorityStatus(raw.commonAuthorityStatus),
    contract: toAuthorityStatus(raw.contractAuthorityStatus),
    broker: toAuthorityStatus(raw.brokerAuthorityStatus),
  },
  insurance: {
    bipdOnFileThousandsUsd: toNumber(raw.bipdInsuranceOnFile),
    bipdRequiredThousandsUsd: toNumber(raw.bipdInsuranceRequired),
    cargoOnFileThousandsUsd: toNumber(raw.cargoInsuranceOnFile),
    bondOnFileThousandsUsd: toNumber(raw.bondInsuranceOnFile),
  },
  fleet: {
    powerUnits: toNumber(raw.totalPowerUnits),
    drivers: toNumber(raw.totalDrivers),
    mcs150Date: toIsoDate(raw.mcs150Date),
    mcs150MileageYear: toNumber(raw.mcs150MileageYear),
    isPassengerCarrier: toFlag(raw.isPassengerCarrier),
  },
  safety: {
    rating: toSafetyRating(raw.safetyRating),
    ratingDate: toIsoDate(raw.safetyRatingDate),
    reviewDate: toIsoDate(raw.reviewDate),
    crashesTotal: toNumber(raw.crashTotal),
    crashesFatal: toNumber(raw.fatalCrash),
    crashesInjury: toNumber(raw.injCrash),
    crashesTowaway: toNumber(raw.towawayCrash),
    driverInspections: toNumber(raw.driverInsp),
    driverOutOfServiceInspections: toNumber(raw.driverOosInsp),
    driverOutOfServiceRate: toNumber(raw.driverOosRate),
    vehicleInspections: toNumber(raw.vehicleInsp),
    vehicleOutOfServiceInspections: toNumber(raw.vehicleOosInsp),
    vehicleOutOfServiceRate: toNumber(raw.vehicleOosRate),
    hazmatInspections: toNumber(raw.hazmatInsp),
  },
  address: {
    street: toText(raw.phyStreet),
    city: toText(raw.phyCity),
    state: toText(raw.phyState),
    postalCode: toText(raw.phyZipcode),
    country: toText(raw.phyCountry),
  },
  snapshotDate: toIsoDate(raw.snapshotDate),
  retrievedAt: toIsoDate(context.retrievedAt),
});
