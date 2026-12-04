import { ConfigService } from '@nestjs/config';
import type { Provider } from '@nestjs/common';
import { FmcsaClient } from '@kyc/fmcsa-client';

import type { TFmcsaConfig } from '../../config/fmcsa.config';

export const FMCSA_CLIENT = Symbol('FMCSA_CLIENT');

/**
 * The client is built even without a webkey: refusing to start would punish every
 * contributor for a credential only deployments need. The service answers 503 instead.
 */
export const fmcsaClientProvider: Provider = {
  provide: FMCSA_CLIENT,
  inject: [ConfigService],
  useFactory: (configService: ConfigService): FmcsaClient => {
    const config = configService.getOrThrow<TFmcsaConfig>('fmcsa');

    return new FmcsaClient({ webKey: config.webKey, baseUrl: config.baseUrl });
  },
};
