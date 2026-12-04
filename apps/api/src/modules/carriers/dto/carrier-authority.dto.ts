import { ApiProperty } from '@nestjs/swagger';
import type { TAuthorityStatus } from '@kyc/fmcsa-client';

const AUTHORITY_STATUSES: TAuthorityStatus[] = ['active', 'inactive', 'none', 'unknown'];

export class CarrierAuthorityDto {
  @ApiProperty({ enum: AUTHORITY_STATUSES, description: 'Authority to haul own freight' })
  common!: TAuthorityStatus;

  @ApiProperty({ enum: AUTHORITY_STATUSES, description: 'Authority to haul under contract' })
  contract!: TAuthorityStatus;

  @ApiProperty({ enum: AUTHORITY_STATUSES, description: 'Authority to broker loads' })
  broker!: TAuthorityStatus;
}
