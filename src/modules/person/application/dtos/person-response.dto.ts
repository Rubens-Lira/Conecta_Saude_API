import { ApiProperty } from "@nestjs/swagger";
import { Person } from "../../domain/entities/person.entity.js";

export class PersonResponseDto {
  @ApiProperty({
    description: 'Identificador único da pessoa',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid'
  })
  id!: string;

  @ApiProperty({
    description: 'Identificador único legível para pessoas',
    example: 13,
    type: 'number'
  })
  number!: number;

  @ApiProperty({
    description: 'Nome completo da pessoa',
    example: 'Rubens Lira',
  })
  name!: string;

  @ApiProperty({
    description: 'Data de nascimento da pessoa no formato ISO (YYYY-MM-DD)',
    example: '2003-10-13',
    format: 'date'
  })
  birthDate!: string;

  @ApiProperty({
    description: 'Data que foi registrado',
    example: '2026-12-30T12:30:46.673Z',
    format: 'date-time'
  })
  createdAt?: Date;

  @ApiProperty({
    description: 'Data que foi atualizado',
    example: '2026-12-30T12:30:46.673Z',
    format: 'date-time'
  })
  updatedAt?: Date;
  
  static fromDomain(person: Person): PersonResponseDto {
    if (person.number == undefined) {
      throw new Error('Person must have a persisted number before serialization.');
    }

    return {
      id: person.id,
      number: person.number,
      name: person.name,
      birthDate: person.birthDate,
      createdAt: person.createdAt,
      updatedAt: person.updatedAt
    };
  }
}