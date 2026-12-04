import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

/** Shape only — what counts as a carrier number is decided once, in the service. */
export class CarrierLookupParamsDto {
  @ApiProperty({
    example: 'MC-123456',
    description: 'DOT or MC number: 1234567, MC-123456, or USDOT 1234567',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(16)
  identifier!: string;
}
