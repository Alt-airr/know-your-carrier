import { ApiProperty } from '@nestjs/swagger';
import type { TSafetyRating } from '@kyc/fmcsa-client';

const SAFETY_RATINGS = ['satisfactory', 'conditional', 'unsatisfactory'];

export class CarrierSafetyDto {
  @ApiProperty({ enum: SAFETY_RATINGS, nullable: true })
  rating!: TSafetyRating;

  @ApiProperty({ type: String, nullable: true, example: '2019-06-18' })
  ratingDate!: string | null;

  @ApiProperty({ type: String, nullable: true, example: '2021-09-10' })
  reviewDate!: string | null;

  @ApiProperty({ type: Number, nullable: true, example: 3 })
  crashesTotal!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 0 })
  crashesFatal!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 1 })
  crashesInjury!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 2 })
  crashesTowaway!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 20 })
  driverInspections!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 2 })
  driverOutOfServiceInspections!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 10, description: 'Percent' })
  driverOutOfServiceRate!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 15 })
  vehicleInspections!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 3 })
  vehicleOutOfServiceInspections!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 20, description: 'Percent' })
  vehicleOutOfServiceRate!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 0 })
  hazmatInspections!: number | null;
}
