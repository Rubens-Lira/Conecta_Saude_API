import { NotFoundDomainException } from "../../../../shared/exceptions/domain-errors.js";
import type { Person, UpdatePersonProps } from "../../domain/entities/person.entity.js";
import type { PersonRepositoryPort } from "../../domain/repositories/person.repository.port.js";

export class UpdatePersonUseCase {
  constructor(
    private readonly personRepository: PersonRepositoryPort,
  ) {}

  async execute(input: UpdatePersonProps): Promise<Person> {
    const person = await this.personRepository.findById(input.id);

    if (!person) {
      throw new NotFoundDomainException(`Person with id "${input.id}" not found`);
    }

    if (input.name !== undefined) {
      person.rename(input.name);
    }

    if (input.birthDate !== undefined) {
      person.changeBirthDate(input.birthDate);
    }

    const updated = await this.personRepository.update(person);

    if (!updated) {
      throw new NotFoundDomainException(`Person with id "${input.id}" not found`);
    }

    return updated;
  }
}
