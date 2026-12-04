import { normalizeCarrier } from './normalize';
import { rawCarrierSchema } from './schemas';
import type { TRawCarrier } from './schemas';

const RAW_CARRIER: TRawCarrier = rawCarrierSchema.parse({
  dotNumber: 1234567,
  legalName: '  SWIFT HAUL LLC  ',
  dbaName: 'SWIFT HAUL',
  ein: '123456789',
  allowedToOperate: 'Y',
  statusCode: 'A',
  oosDate: null,
  snapshotDate: '2026-11-30',
  commonAuthorityStatus: 'A',
  contractAuthorityStatus: 'I',
  brokerAuthorityStatus: 'N',
  bipdInsuranceOnFile: '1000',
  bipdInsuranceRequired: '750',
  cargoInsuranceOnFile: '100',
  bondInsuranceOnFile: '0',
  totalPowerUnits: '12',
  totalDrivers: 14,
  mcs150Date: '01-JUN-2020',
  mcs150MileageYear: '2019',
  isPassengerCarrier: 'N',
  safetyRating: 'S',
  safetyRatingDate: 1560816000000,
  reviewDate: '2021-09-10T00:00:00.000Z',
  crashTotal: 3,
  fatalCrash: 0,
  injCrash: 1,
  towawayCrash: 2,
  driverInsp: 20,
  driverOosInsp: 2,
  driverOosRate: '10.0',
  vehicleInsp: 15,
  vehicleOosInsp: 3,
  vehicleOosRate: '20.0',
  hazmatInsp: 0,
  phyStreet: '100 FREIGHT WAY',
  phyCity: 'DALLAS',
  phyState: 'TX',
  phyZipcode: '75201',
  phyCountry: 'US',
});

describe('normalizeCarrier', () => {
  it('renames upstream fields onto the domain model', () => {
    const carrier = normalizeCarrier(RAW_CARRIER, { retrievedAt: '2026-12-01' });

    expect(carrier.dotNumber).toBe('1234567');
    expect(carrier.legalName).toBe('SWIFT HAUL LLC');
    expect(carrier.address).toEqual({
      street: '100 FREIGHT WAY',
      city: 'DALLAS',
      state: 'TX',
      postalCode: '75201',
      country: 'US',
    });
    expect(carrier.fleet.powerUnits).toBe(12);
    expect(carrier.fleet.drivers).toBe(14);
    expect(carrier.retrievedAt).toBe('2026-12-01');
  });

  it('turns sentinels into booleans and enums', () => {
    const carrier = normalizeCarrier(RAW_CARRIER);

    expect(carrier.isAllowedToOperate).toBe(true);
    expect(carrier.operatingStatus).toBe('active');
    expect(carrier.fleet.isPassengerCarrier).toBe(false);
    expect(carrier.authority).toEqual({
      common: 'active',
      contract: 'inactive',
      broker: 'none',
    });
    expect(carrier.safety.rating).toBe('satisfactory');
  });

  it('reads the three date formats FMCSA mixes', () => {
    const carrier = normalizeCarrier(RAW_CARRIER);

    expect(carrier.fleet.mcs150Date).toBe('2020-06-01');
    expect(carrier.safety.ratingDate).toBe('2019-06-18');
    expect(carrier.safety.reviewDate).toBe('2021-09-10');
    expect(carrier.snapshotDate).toBe('2026-11-30');
  });

  it('reports absent and unusable values as null instead of guessing', () => {
    const carrier = normalizeCarrier(
      rawCarrierSchema.parse({
        dotNumber: '7',
        legalName: 'MINIMAL CARRIER',
        dbaName: '   ',
        safetyRating: 'X',
        statusCode: null,
        bipdInsuranceOnFile: 'N/A',
        mcs150Date: 'not a date',
      }),
    );

    expect(carrier.dbaName).toBeNull();
    expect(carrier.ein).toBeNull();
    expect(carrier.safety.rating).toBeNull();
    expect(carrier.operatingStatus).toBe('unknown');
    expect(carrier.authority.common).toBe('unknown');
    expect(carrier.insurance.bipdOnFileThousandsUsd).toBeNull();
    expect(carrier.fleet.mcs150Date).toBeNull();
    expect(carrier.isAllowedToOperate).toBeNull();
  });

  it('carries the docket number only when the lookup knew it', () => {
    expect(normalizeCarrier(RAW_CARRIER).docketNumber).toBeNull();
    expect(normalizeCarrier(RAW_CARRIER, { docketNumber: '123456' }).docketNumber).toBe('123456');
  });
});
