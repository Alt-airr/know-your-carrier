import { registerAs } from '@nestjs/config';

import { validateEnv } from './env';

export const fmcsaConfig = registerAs('fmcsa', () => {
  const env = validateEnv(process.env);

  return {
    webKey: env.FMCSA_WEB_KEY,
    baseUrl: env.FMCSA_BASE_URL,
    isConfigured: env.FMCSA_WEB_KEY.length > 0,
  };
});

export type TFmcsaConfig = ReturnType<typeof fmcsaConfig>;
