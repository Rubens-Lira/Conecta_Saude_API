import { CreatePersonProps, Person } from "../../domain/entities/person.entity.js";
import { PersonRepositoryPort } from "../../domain/repositories/person.repository.port.js";

export type IdGenerator = () => string;

export class CreatePersonUseCase {
  constructor(
    private readonly personRepository: PersonRepositoryPort,
    private readonly IdGenerator: IdGenerator
  ) {}

  async execute(input: CreatePersonProps): Promise<Person> {
    const person = Person.create(
      {
        id: input.id,
        name: input.name,
        birthDate: input.birthDate
      },
      this.IdGenerator
    );

    return this.personRepository.save(person);
  }
}