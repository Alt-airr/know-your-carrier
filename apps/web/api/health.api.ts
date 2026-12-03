import { staticHealthEndpoints } from '@/models/health.model';
import { http } from '@/utils';
import type { IGetHealthResponse } from '@/types';

export class HealthAPI {
  static getHealth(): Promise<IGetHealthResponse> {
    return http<IGetHealthResponse>(staticHealthEndpoints.HEALTH);
  }
}
