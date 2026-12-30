import { NotFoundDomainException } from "../../../../shared/exceptions/domain.exception.js";
import { Person } from "../../domain/entities/person.entity.js";
import { PersonRepositoryPort } from "../../domain/repositories/person.repository.port.js";

export class FindPersonByNumberUseCase {
  constructor(
    private readonly personRepository: PersonRepositoryPort
  ) { }

  async execute(number: number): Promise<Person | null> {
    const person = await this.personRepository.findByNumber(number);

    if (!person) {
      throw new NotFoundDomainException(`Person with number "${number}" not found`);
    }

    return person;
  }
}