import { registerAs } from '@nestjs/config';

import { validateEnv } from './env';

export const appConfig = registerAs('app', () => {
  const env = validateEnv(process.env);

  return {
    nodeEnv: env.NODE_ENV,
    port: env.PORT,
    corsOrigins: env.CORS_ORIGINS,
    isProduction: env.NODE_ENV === 'production',
  };
});

export type TAppConfig = ReturnType<typeof appConfig>;
