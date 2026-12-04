import { getCarrierEndpoints } from '@/models/carrier.model';
import { http } from '@/utils';
import type { IGetCarrierProfileResponse } from '@/types';

export class CarrierAPI {
  static getProfile(identifier: string, signal?: AbortSignal): Promise<IGetCarrierProfileResponse> {
    return http<IGetCarrierProfileResponse>(getCarrierEndpoints({ identifier }).PROFILE, {
      signal,
    });
  }
}
