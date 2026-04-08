import { IsEmail, IsString } from 'class-validator';

export class ActivateDto {
  @IsString()
  code: string;

  @IsEmail()
  email: string;
}
