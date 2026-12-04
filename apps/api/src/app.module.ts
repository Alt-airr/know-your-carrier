import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { appConfig } from './config/app.config';
import { fmcsaConfig } from './config/fmcsa.config';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, fmcsaConfig],
      // validation happens inside appConfig via the zod schema — a bad env throws here
    }),
    HealthModule,
  ],
})
export class AppModule {}
