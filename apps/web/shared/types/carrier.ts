export type TAuthorityStatus = 'active' | 'inactive' | 'none' | 'unknown';

export type TOperatingStatus = 'active' | 'inactive' | 'unknown';

export type TSafetyRating = 'satisfactory' | 'conditional' | 'unsatisfactory' | null;

export interface ICarrierAuthority {
  common: TAuthorityStatus;
  contract: TAuthorityStatus;
  broker: TAuthorityStatus;
}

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

/** Mirrors `CarrierProfileResponseDto` in the API's OpenAPI contract. */
export interface IGetCarrierProfileResponse {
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
  retrievedAt: string | null;
}

/** What the UI needs to know about a failed lookup, independent of transport details. */
export type TCarrierLookupFailure = 'not-found' | 'invalid' | 'unavailable' | 'unknown';
