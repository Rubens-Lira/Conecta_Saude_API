import type { PaginationParans, PaginationResult } from "../../../../shared/domain/pagination.js";
import type { CreatePersonProps, UpdatePersonProps } from "../entities/person.entity.js";
import { Person } from "../entities/person.entity.js";

export const PERSON_REPOSITORY = Symbol('PERSON_REPOSITORY');

export interface ListPersonQuery extends PaginationParans {
  name?: string;
}

export interface PersonRepositoryPort {
  save(person: CreatePersonProps): Promise<Person>;
  findById(id: string): Promise<Person | null>;
  findByNumber(number: number): Promise<Person | null>;
  list(query: ListPersonQuery): Promise<PaginationResult<Person>>;
  update(person: UpdatePersonProps): Promise<Person | null>;
}