import { Person } from "../../domain/entities/person.entity.js";

export class PersonResponseDto {
  id!: string;
  number!: number;
  name!: string;
  birthDate!: string;
  createdAt?: Date;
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