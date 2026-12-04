export type TCarrierIdentifierType = 'DOT' | 'MC';

export interface ICarrierIdentifier {
  type: TCarrierIdentifierType;
  /** Digits only, leading zeros removed. */
  value: string;
}

export type TAuthorityStatus = 'active' | 'inactive' | 'none' | 'unknown';

export type TOperatingStatus = 'active' | 'inactive' | 'unknown';

export type TSafetyRating = 'satisfactory' | 'conditional' | 'unsatisfactory' | null;

export interface ICarrierAuthority {
  common: TAuthorityStatus;
  contract: TAuthorityStatus;
  broker: TAuthorityStatus;
}

/**
 * Amounts are reported by FMCSA in thousands of US dollars; they are carried through
 * unconverted so a caller never has to guess whether a figure was rescaled.
 */
export interface ICarrierInsurance {
  bipdOnFileThousandsUsd: number | null;
  bipdRequiredThousandsUsd: number | null;
  cargoOnFileThousandsUsd: number | null;
  bondOnFileThousandsUsd: number | null;
}

export interface ICarrierFleet {
  powerUnits: number | null;
  drivers: number | null;
  mcs150Date: string | null;
  mcs150MileageYear: number | null;
  isPassengerCarrier: boolean | null;
}

export interface ICarrierSafety {
  rating: TSafetyRating;
  ratingDate: string | null;
  reviewDate: string | null;
  crashesTotal: number | null;
  crashesFatal: number | null;
  crashesInjury: number | null;
  crashesTowaway: number | null;
  driverInspections: number | null;
  driverOutOfServiceInspections: number | null;
  driverOutOfServiceRate: number | null;
  vehicleInspections: number | null;
  vehicleOutOfServiceInspections: number | null;
  vehicleOutOfServiceRate: number | null;
  hazmatInspections: number | null;
}

export interface ICarrierAddress {
  street: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
}

/**
 * The one carrier shape this library promises. Upstream field names and sentinels
 * ("Y", "N", "A", "I") never leave the normaliser.
 */
export interface INormalizedCarrier {
  dotNumber: string;
  docketNumber: string | null;
  legalName: string;
  dbaName: string | null;
  ein: string | null;
  isAllowedToOperate: boolean | null;
  operatingStatus: TOperatingStatus;
  outOfServiceDate: string | null;
  authority: ICarrierAuthority;
  insurance: ICarrierInsurance;
  fleet: ICarrierFleet;
  safety: ICarrierSafety;
  address: ICarrierAddress;
  snapshotDate: string | null;
  /** When FMCSA assembled the answer, as reported in the response envelope. */
  retrievedAt: string | null;
}
