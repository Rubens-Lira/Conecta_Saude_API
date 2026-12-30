import { IsDateString, IsNotEmpty, IsString, IsUUID, MaxLength, MinLength } from 'class-validator'

export class UpdatePersonDto {
  @IsString()
  @MinLength(2)
  @MaxLength(255)
  name?: string;

  @IsDateString({ strict: true })
  birthDate?: string;
}