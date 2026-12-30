import { Person } from "../../domain/entities/person.entity.js";
import { PersonModel } from "../models/person.model.js";

export class PersonMapper {
  static toDomain(model: PersonModel): Person {
    return Person.reconstitute({
      id: model.id,
      number: model.number,
      name: model.name,
      birthDate: model.birthDate,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt
    })
  }
}