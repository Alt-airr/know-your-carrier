import { Body, Controller, Post } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { IsInt, IsString, Min } from 'class-validator';
import request from 'supertest';

import { AppModule } from '../src/app.module';
import { configureApp } from '../src/main';

/** Test-only validated route: proves the global pipe without shipping a demo endpoint. */
class EchoDto {
  @IsString()
  name!: string;

  @IsInt()
  @Min(1)
  count!: number;
}

@Controller('echo')
class EchoController {
  @Post()
  echo(@Body() dto: EchoDto): EchoDto {
    return dto;
  }
}

describe('API shell (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
      controllers: [EchoController],
    }).compile();

    app = moduleRef.createNestApplication({ logger: false });
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health → 200 ok with uptime and timestamp', async () => {
    const response = await request(app.getHttpServer()).get('/health').expect(200);

    expect(response.body.status).toBe('ok');
    expect(typeof response.body.uptime).toBe('number');
    expect(typeof response.body.timestamp).toBe('string');
  });

  it('unknown route → 404 with the standard error body', async () => {
    const response = await request(app.getHttpServer()).get('/v1/nope').expect(404);

    expect(response.body).toMatchObject({
      statusCode: 404,
      error: expect.any(String),
      path: '/v1/nope',
    });
    expect(typeof response.body.timestamp).toBe('string');
    expect(response.body.message).toBeDefined();
  });

  it('validation failure → 400 with field-level messages, unknown fields stripped', async () => {
    const response = await request(app.getHttpServer())
      .post('/v1/echo')
      .send({ name: 42, count: 0, hacker: true })
      .expect(400);

    expect(response.body.statusCode).toBe(400);
    expect(Array.isArray(response.body.message)).toBe(true);
    expect(response.body.message.join(' ')).toMatch(/name/);
    expect(response.body.message.join(' ')).toMatch(/count/);
  });

  it('valid body passes and unknown fields are stripped', async () => {
    const response = await request(app.getHttpServer())
      .post('/v1/echo')
      .send({ name: 'ok', count: 2, hacker: true })
      .expect(201);

    expect(response.body).toEqual({ name: 'ok', count: 2 });
  });
});
