import { z } from 'zod';

/** QCMobile is inconsistent about types: the same field arrives as a string or a number. */
const looseValue = z.union([z.string(), z.number()]).nullish();

export const rawCarrierSchema = z.object({
  dotNumber: z.union([z.string(), z.number()]),
  legalName: z.string(),
  dbaName: looseValue,
  ein: looseValue,
  allowedToOperate: looseValue,
  statusCode: looseValue,
  oosDate: looseValue,
  snapshotDate: looseValue,
  commonAuthorityStatus: looseValue,
  contractAuthorityStatus: looseValue,
  brokerAuthorityStatus: looseValue,
  bipdInsuranceOnFile: looseValue,
  bipdInsuranceRequired: looseValue,
  cargoInsuranceOnFile: looseValue,
  bondInsuranceOnFile: looseValue,
  totalPowerUnits: looseValue,
  totalDrivers: looseValue,
  mcs150Date: looseValue,
  mcs150MileageYear: looseValue,
  isPassengerCarrier: looseValue,
  safetyRating: looseValue,
  safetyRatingDate: looseValue,
  reviewDate: looseValue,
  crashTotal: looseValue,
  fatalCrash: looseValue,
  injCrash: looseValue,
  towawayCrash: looseValue,
  driverInsp: looseValue,
  driverOosInsp: looseValue,
  driverOosRate: looseValue,
  vehicleInsp: looseValue,
  vehicleOosInsp: looseValue,
  vehicleOosRate: looseValue,
  hazmatInsp: looseValue,
  phyStreet: looseValue,
  phyCity: looseValue,
  phyState: looseValue,
  phyZipcode: looseValue,
  phyCountry: looseValue,
});

export type TRawCarrier = z.infer<typeof rawCarrierSchema>;

const carrierWrapperSchema = z.object({ carrier: rawCarrierSchema });

/**
 * One carrier comes wrapped in an object, a docket lookup in an array, and an unknown
 * number in an empty or null content field.
 */
export const carrierEnvelopeSchema = z.object({
  content: z.union([carrierWrapperSchema, z.array(carrierWrapperSchema), z.null()]).optional(),
  retrievalDate: looseValue,
});

export type TCarrierEnvelope = z.infer<typeof carrierEnvelopeSchema>;
