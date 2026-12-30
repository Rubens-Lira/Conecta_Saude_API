import { NotFoundDomainException } from "../../../../shared/exceptions/domain.exception.js";
import { Person } from "../../domain/entities/person.entity.js";
import { PersonRepositoryPort } from "../../domain/repositories/person.repository.port.js";

export class FindPersonByIdUseCase {
  constructor(
    private readonly personRepository: PersonRepositoryPort
  ) { }

  async execute(id: string): Promise<Person | null> {
    const person = await this.personRepository.findById(id);

    if (!person) {
      throw new NotFoundDomainException(`Person with id "${id}" not found`);
    }

    return person;
  }
}