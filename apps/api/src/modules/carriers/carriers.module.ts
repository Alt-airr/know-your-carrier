import { Module } from '@nestjs/common';

import { FMCSA_CLIENT, fmcsaClientProvider } from './fmcsa-client.provider';

@Module({
  providers: [fmcsaClientProvider],
  exports: [FMCSA_CLIENT],
})
export class CarriersModule {}
