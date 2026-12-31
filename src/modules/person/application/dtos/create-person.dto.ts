import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator'

export class CreatePersonDto {
  @ApiProperty({ example: 'Rubens Lira', description: 'Nome completo' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(255)
  name!: string;

  @ApiProperty({ example: '2003-10-13', format: 'date' })
  @IsDateString({ strict: true })
  birthDate!: string;
}