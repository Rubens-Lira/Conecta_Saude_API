import { IsDateString, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator'

export class CreatePersonDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(255)
  name!: string;

  @IsDateString({ strict: true })
  birthDate!: string;
}