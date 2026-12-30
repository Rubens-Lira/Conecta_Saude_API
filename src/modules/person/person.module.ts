import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { PersonModel } from "./infrastructure/models/person.model.js";
import { PERSON_REPOSITORY, PersonRepositoryPort } from "./domain/repositories/person.repository.port.js";
import { SequelizePersonRepository } from "./infrastructure/repositories/sequelize-person.repository.js";
import { randomUUID } from "crypto";
import { CreatePersonUseCase } from "./application/use_cases/create-person.use_case.js";
import { UpdatePersonUseCase } from "./application/use_cases/update-person.use_case.js";
import { FindPersonByIdUseCase } from "./application/use_cases/find-person-by-id.use_case.js";
import { FindPersonByNumberUseCase } from "./application/use_cases/find-person-by-number.use_case.js";
import { PersonController } from "./presentation/controllers/person.controller.js";
import { ListPeopleUseCase } from "./application/use_cases/list-people.use_case.js";

export const ID_GENERATOR = Symbol('ID_GENERATOR');

@Module({
  imports: [SequelizeModule.forFeature([PersonModel])],
  controllers: [PersonController],
  providers: [
    {
      provide: PERSON_REPOSITORY,
      useClass: SequelizePersonRepository
    },
    {
      provide: ID_GENERATOR,
      useValue: () => randomUUID()
    },
    {
      provide: CreatePersonUseCase,
      useFactory: (
        personRepository: PersonRepositoryPort,
        idGenerator: () => string,
      ) => new CreatePersonUseCase(personRepository, idGenerator),
      inject: [PERSON_REPOSITORY, ID_GENERATOR]
    },
    {
      provide: FindPersonByIdUseCase,
      useFactory: (personRepository: PersonRepositoryPort) =>
        new FindPersonByIdUseCase(personRepository), inject: [PERSON_REPOSITORY]
    },
    {
      provide: FindPersonByNumberUseCase,
      useFactory: (personRepository: PersonRepositoryPort) =>
        new FindPersonByNumberUseCase(personRepository), inject: [PERSON_REPOSITORY]
    },
    {
      provide: ListPeopleUseCase,
      useFactory: (personRepository: PersonRepositoryPort) =>
        new ListPeopleUseCase(personRepository), inject: [PERSON_REPOSITORY]
    },
    {
      provide: UpdatePersonUseCase,
      useFactory: (personRepository: PersonRepositoryPort) =>
        new UpdatePersonUseCase(personRepository), inject: [PERSON_REPOSITORY]
    }
  ],
  exports: [PERSON_REPOSITORY, CreatePersonUseCase, FindPersonByIdUseCase, FindPersonByNumberUseCase, ListPeopleUseCase, UpdatePersonUseCase]
})
export class PersonModule { }