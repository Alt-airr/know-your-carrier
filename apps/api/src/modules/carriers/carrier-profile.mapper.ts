import type { INormalizedCarrier } from '@kyc/fmcsa-client';

import { CarrierProfileResponseDto } from './dto/carrier-profile-response.dto';

/**
 * An explicit copy, not a spread: a field added to the library never reaches the public
 * API contract until someone decides it should.
 */
export const toCarrierProfileResponse = (
  carrier: INormalizedCarrier,
): CarrierProfileResponseDto => ({
  dotNumber: carrier.dotNumber,
  docketNumber: carrier.docketNumber,
  legalName: carrier.legalName,
  dbaName: carrier.dbaName,
  ein: carrier.ein,
  isAllowedToOperate: carrier.isAllowedToOperate,
  operatingStatus: carrier.operatingStatus,
  outOfServiceDate: carrier.outOfServiceDate,
  authority: {
    common: carrier.authority.common,
    contract: carrier.authority.contract,
    broker: carrier.authority.broker,
  },
  insurance: {
    bipdOnFileThousandsUsd: carrier.insurance.bipdOnFileThousandsUsd,
    bipdRequiredThousandsUsd: carrier.insurance.bipdRequiredThousandsUsd,
    cargoOnFileThousandsUsd: carrier.insurance.cargoOnFileThousandsUsd,
    bondOnFileThousandsUsd: carrier.insurance.bondOnFileThousandsUsd,
  },
  fleet: {
    powerUnits: carrier.fleet.powerUnits,
    drivers: carrier.fleet.drivers,
    mcs150Date: carrier.fleet.mcs150Date,
    mcs150MileageYear: carrier.fleet.mcs150MileageYear,
    isPassengerCarrier: carrier.fleet.isPassengerCarrier,
  },
  safety: {
    rating: carrier.safety.rating,
    ratingDate: carrier.safety.ratingDate,
    reviewDate: carrier.safety.reviewDate,
    crashesTotal: carrier.safety.crashesTotal,
    crashesFatal: carrier.safety.crashesFatal,
    crashesInjury: carrier.safety.crashesInjury,
    crashesTowaway: carrier.safety.crashesTowaway,
    driverInspections: carrier.safety.driverInspections,
    driverOutOfServiceInspections: carrier.safety.driverOutOfServiceInspections,
    driverOutOfServiceRate: carrier.safety.driverOutOfServiceRate,
    vehicleInspections: carrier.safety.vehicleInspections,
    vehicleOutOfServiceInspections: carrier.safety.vehicleOutOfServiceInspections,
    vehicleOutOfServiceRate: carrier.safety.vehicleOutOfServiceRate,
    hazmatInspections: carrier.safety.hazmatInspections,
  },
  address: {
    street: carrier.address.street,
    city: carrier.address.city,
    state: carrier.address.state,
    postalCode: carrier.address.postalCode,
    country: carrier.address.country,
  },
  snapshotDate: carrier.snapshotDate,
  retrievedAt: carrier.retrievedAt,
});
