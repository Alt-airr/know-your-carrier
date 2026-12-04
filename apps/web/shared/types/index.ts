export type TRequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface IGetHealthResponse {
  status: string;
  uptime: number;
  timestamp: string;
}

export type {
  ICarrierAddress,
  ICarrierAuthority,
  ICarrierFleet,
  ICarrierInsurance,
  ICarrierSafety,
  IGetCarrierProfileResponse,
  TAuthorityStatus,
  TCarrierLookupFailure,
  TOperatingStatus,
  TSafetyRating,
} from './carrier';
