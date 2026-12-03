import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { RequestLoggingInterceptor } from './common/interceptors/request-logging.interceptor';
import type { TAppConfig } from './config/app.config';

export const configureApp = (app: Awaited<ReturnType<typeof NestFactory.create>>): void => {
  app.setGlobalPrefix('v1', { exclude: ['health'] });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      // no implicit conversion: it silently coerces 42 → "42" past @IsString —
      // wrong defaults for a data-correctness product; use @Type() explicitly
    }),
  );

  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new RequestLoggingInterceptor());
};

const bootstrap = async (): Promise<void> => {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  const config = app.get(ConfigService).getOrThrow<TAppConfig>('app');

  configureApp(app);
  app.enableCors({ origin: config.corsOrigins });
  app.enableShutdownHooks();

  const openApiConfig = new DocumentBuilder()
    .setTitle('Know Your Carrier API')
    .setDescription('Open-source carrier vetting on public FMCSA data')
    .setVersion('0.1')
    .build();

  SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, openApiConfig));

  await app.listen(config.port);

  new Logger('Bootstrap').log(`API listening on :${config.port}, docs at /docs`);
};

void bootstrap();
