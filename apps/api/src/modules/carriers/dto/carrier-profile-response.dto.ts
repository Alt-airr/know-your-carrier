import { ApiProperty } from '@nestjs/swagger';
import type { TOperatingStatus } from '@kyc/fmcsa-client';

import { CarrierAddressDto } from './carrier-address.dto';
import { CarrierAuthorityDto } from './carrier-authority.dto';
import { CarrierFleetDto } from './carrier-fleet.dto';
import { CarrierInsuranceDto } from './carrier-insurance.dto';
import { CarrierSafetyDto } from './carrier-safety.dto';

const OPERATING_STATUSES: TOperatingStatus[] = ['active', 'inactive', 'unknown'];

/** The recorded contract: one live FMCSA snapshot of a single carrier. */
export class CarrierProfileResponseDto {
  @ApiProperty({ example: '1234567' })
  dotNumber!: string;

  @ApiProperty({
    type: String,
    nullable: true,
    example: '123456',
    description: 'Known only when the carrier was looked up by docket number',
  })
  docketNumber!: string | null;

  @ApiProperty({ example: 'SWIFT HAUL LLC' })
  legalName!: string;

  @ApiProperty({ type: String, nullable: true, example: 'SWIFT HAUL' })
  dbaName!: string | null;

  @ApiProperty({ type: String, nullable: true })
  ein!: string | null;

  @ApiProperty({ type: Boolean, nullable: true })
  isAllowedToOperate!: boolean | null;

  @ApiProperty({ enum: OPERATING_STATUSES })
  operatingStatus!: TOperatingStatus;

  @ApiProperty({ type: String, nullable: true, example: null })
  outOfServiceDate!: string | null;

  @ApiProperty({ type: CarrierAuthorityDto })
  authority!: CarrierAuthorityDto;

  @ApiProperty({ type: CarrierInsuranceDto })
  insurance!: CarrierInsuranceDto;

  @ApiProperty({ type: CarrierFleetDto })
  fleet!: CarrierFleetDto;

  @ApiProperty({ type: CarrierSafetyDto })
  safety!: CarrierSafetyDto;

  @ApiProperty({ type: CarrierAddressDto })
  address!: CarrierAddressDto;

  @ApiProperty({ type: String, nullable: true, example: '2026-11-30' })
  snapshotDate!: string | null;

  @ApiProperty({
    type: String,
    nullable: true,
    example: '2026-12-01',
    description: 'When FMCSA assembled this answer',
  })
  retrievedAt!: string | null;
}
