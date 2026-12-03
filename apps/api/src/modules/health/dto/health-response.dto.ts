import { ApiProperty } from '@nestjs/swagger';

export class HealthResponseDto {
  @ApiProperty({ example: 'ok' })
  status!: 'ok';

  @ApiProperty({ description: 'Process uptime in seconds', example: 12.34 })
  uptime!: number;

  @ApiProperty({ example: '2026-12-03T12:00:00.000Z' })
  timestamp!: string;
}
