import { ApiProperty } from '@nestjs/swagger';

export class CarrierFleetDto {
  @ApiProperty({ type: Number, nullable: true, example: 12 })
  powerUnits!: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 14 })
  drivers!: number | null;

  @ApiProperty({
    type: String,
    nullable: true,
    example: '2020-06-01',
    description: 'Date of the most recent MCS-150 filing',
  })
  mcs150Date!: string | null;

  @ApiProperty({ type: Number, nullable: true, example: 2019 })
  mcs150MileageYear!: number | null;

  @ApiProperty({ type: Boolean, nullable: true })
  isPassengerCarrier!: boolean | null;
}
