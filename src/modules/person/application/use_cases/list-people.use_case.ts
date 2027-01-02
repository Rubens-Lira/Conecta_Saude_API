import type { Person } from '../../domain/entities/person.entity.js';
import type { PersonRepositoryPort } from '../../domain/repositories/person.repository.port.js';

export interface ListPeopleInput {
  page?: number;
  limit?: number;
  name?: string;
}

export interface ListPeopleOutput {
  items: Person[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
}

export class ListPeopleUseCase {
  constructor(
    private readonly personRepository: PersonRepositoryPort,
  ) {}

  async execute(input: ListPeopleInput = {}): Promise<ListPeopleOutput> {
    const page = Math.max(1, input.page ?? 1);
    const limit = Math.min(100, Math.max(1, input.limit ?? 20));

    const { items, total } = await this.personRepository.list({
      page,
      limit,
      name: input.name?.trim() || undefined,
    });

    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
    const hasNextPage = page < totalPages;

    return { items, total, page, limit, totalPages, hasNextPage };
  }
}
