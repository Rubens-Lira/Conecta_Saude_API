import { Injectable } from "@nestjs/common";
import { ListPersonQuery, PersonRepositoryPort } from "../../domain/repositories/person.repository.port.js";
import { CreatePersonProps, Person, UpdatePersonProps } from "../../domain/entities/person.entity.js";
import { InjectModel } from "@nestjs/sequelize";
import { PersonModel } from "../models/person.model.js";
import { PersonMapper } from "../mappers/person.mapper.js";
import { PaginationResult } from "../../../../shared/domain/pagination.js";
import { Op, UniqueConstraintError, WhereOptions } from "sequelize";
import { ConflictDomainException, NotFoundDomainException, ValidationDomainException } from "../../../../shared/exceptions/domain-erros.js";

@Injectable()
export class SequelizePersonRepository implements PersonRepositoryPort {
  constructor(
    @InjectModel(PersonModel)
    private readonly personModel: typeof PersonModel
  ) { }

  async save(person: CreatePersonProps): Promise<Person> {
    try {
      const created = await this.personModel.create({
        id: person.id,
        name: person.name,
        birthDate: person.birthDate
      });

      return PersonMapper.toDomain(created);
    } catch (error) {
      this.mapPersistenceError(error);
    }
  }

  async findById(id: string): Promise<Person | null> {
    const record = await this.personModel.findByPk(id);
    return record ? PersonMapper.toDomain(record) : null
  }

  async findByNumber(number: number): Promise<Person | null> {
    const record = await this.personModel.findOne({ where: { number } });
    return record ? PersonMapper.toDomain(record) : null
  }

  async list(query: ListPersonQuery = {}): Promise<PaginationResult<Person>> {
    const page = Math.max(1, query.page ?? 1);
    const limit = Math.min(100, Math.max(query.limit ?? 20));
    const offset = (page - 1) * limit;

    const where: WhereOptions<PersonModel> = {}

    const name = query.name?.trim();

    if (name) {
      where.name = { [Op.iLike]: `${name}%` };
    }

    const { rows, count } = await this.personModel.findAndCountAll({
      where,
      limit,
      offset,
      order: [['number', 'ASC']]
    });

    return {
      items: rows.map(PersonMapper.toDomain),
      total: count,
      page,
      limit
    };
  }

  async update(person: Person): Promise<Person | null> {
    try {
      const record = await this.personModel.findByPk(person.id);
      if (!record) {
        return null;
      }

      await record.update({
        name: person.name,
        birthDate: person.birthDate,
      });

      return PersonMapper.toDomain(record);
    } catch (error) {
      this.mapPersistenceError(error); // : never
    }
  }


  private mapPersistenceError(error: unknown): never {
    const pgCode =
      (error as { parent?: { code?: string }; original?: { code?: string } })?.parent?.code ??
      (error as { original?: { code?: string } })?.original?.code;

    if (error instanceof UniqueConstraintError || pgCode === '23505') {
      throw new ConflictDomainException('Record already exists', { cause: error });
    }

    if (pgCode === '23503' || pgCode === '23502') {
      throw new ValidationDomainException('Invalid persistence data', { cause: error });
    }

    throw error;
  }
}