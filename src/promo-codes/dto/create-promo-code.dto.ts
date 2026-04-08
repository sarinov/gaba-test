import { IsString, IsNumber, Min, Max, IsDateString, IsInt } from 'class-validator';

export class CreatePromoCodeDto {
  @IsString()
  code: string;

  @IsNumber()
  @Min(1)
  @Max(100)
  discount: number;

  @IsInt()
  @Min(1)
  maxActivations: number;

  @IsDateString()
  expiresAt: string;
}
