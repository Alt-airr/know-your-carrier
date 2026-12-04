import { normalizeCarrier, rawCarrierSchema } from '@kyc/fmcsa-client';

import { toCarrierProfileResponse } from './carrier-profile.mapper';

const carrier = normalizeCarrier(
  rawCarrierSchema.parse({
    dotNumber: 1234567,
    legalName: 'SWIFT HAUL LLC',
    allowedToOperate: 'Y',
    statusCode: 'A',
    commonAuthorityStatus: 'A',
    bipdInsuranceOnFile: '1000',
    totalPowerUnits: '12',
    crashTotal: 3,
    phyState: 'TX',
  }),
  { docketNumber: '123456', retrievedAt: '2026-12-01' },
);

describe('toCarrierProfileResponse', () => {
  it('carries every section of the record onto the response', () => {
    const response = toCarrierProfileResponse(carrier);

    expect(response.dotNumber).toBe('1234567');
    expect(response.docketNumber).toBe('123456');
    expect(response.legalName).toBe('SWIFT HAUL LLC');
    expect(response.isAllowedToOperate).toBe(true);
    expect(response.operatingStatus).toBe('active');
    expect(response.authority.common).toBe('active');
    expect(response.insurance.bipdOnFileThousandsUsd).toBe(1000);
    expect(response.fleet.powerUnits).toBe(12);
    expect(response.safety.crashesTotal).toBe(3);
    expect(response.address.state).toBe('TX');
    expect(response.retrievedAt).toBe('2026-12-01');
  });

  it('keeps the contract closed to fields the library may add later', () => {
    const extended = { ...carrier, riskScore: 42 } as typeof carrier;

    expect(toCarrierProfileResponse(extended)).not.toHaveProperty('riskScore');
  });
});
