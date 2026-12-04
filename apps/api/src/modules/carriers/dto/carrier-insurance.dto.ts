import { ApiProperty } from '@nestjs/swagger';

/** Amounts stay in thousands of US dollars, exactly as FMCSA reports them. */
export class CarrierInsuranceDto {
  @ApiProperty({ type: Number, nullable: true, example: 1000 })
  bipdOnFileThousandsUsd!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 750 })
  bipdRequiredThousandsUsd!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 100 })
  cargoOnFileThousandsUsd!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 0 })
  bondOnFileThousandsUsd!: number | null;
}
