import { ApiProperty } from '@nestjs/swagger';

export class CarrierAddressDto {
  @ApiProperty({ type: String, nullable: true, example: '100 FREIGHT WAY' })
  street!: string | null;

  @ApiProperty({ type: String, nullable: true, example: 'DALLAS' })
  city!: string | null;

  @ApiProperty({ type: String, nullable: true, example: 'TX' })
  state!: string | null;

  @ApiProperty({ type: String, nullable: true, example: '75201' })
  postalCode!: string | null;

  @ApiProperty({ type: String, nullable: true, example: 'US' })
  country!: string | null;
}
