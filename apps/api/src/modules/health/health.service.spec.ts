import { Test } from '@nestjs/testing';

import { HealthService } from './health.service';

describe('HealthService', () => {
  let service: HealthService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [HealthService],
    }).compile();

    service = moduleRef.get(HealthService);
  });

  it('reports ok with uptime and an ISO timestamp', () => {
    const report = service.getReport();

    expect(report.status).toBe('ok');
    expect(report.uptime).toBeGreaterThanOrEqual(0);
    expect(new Date(report.timestamp).toISOString()).toBe(report.timestamp);
  });
});
