import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Query } from "@nestjs/common";
import { CreatePersonUseCase } from "../../application/use_cases/create-person.use_case.js";
import { CreatePersonDto } from "../../application/dtos/create-person.dto.js";
import { PersonResponseDto } from "../../application/dtos/person-response.dto.js";
import { UpdatePersonUseCase } from "../../application/use_cases/update-person.use_case.js";
import { UpdatePersonDto } from "../../application/dtos/update-person.dto.js";
import { FindPersonByIdUseCase } from "../../application/use_cases/find-person-by-id.use_case.js";
import { FindPersonByNumberUseCase } from "../../application/use_cases/find-person-by-number.use_case.js";
import { ListPeopleUseCase } from "../../application/use_cases/list-people.use_case.js";
import { ListPeopleQueryDto } from "../../application/dtos/list-person.dto.js";
import { ListPeopleResponseDto } from "../../application/dtos/list-people-response.dto.js";

@Controller('person')
export class PersonController {
  constructor(
    private readonly createPersonUseCase: CreatePersonUseCase,
    private readonly findPersonByIdUseCase: FindPersonByIdUseCase,
    private readonly findPersonByNumberUseCase: FindPersonByNumberUseCase,
    private readonly listPeopleUseCase: ListPeopleUseCase,
    private readonly updatePersonUseCase: UpdatePersonUseCase
  ) { }

  @Post('create')
  async create(@Body() dto: CreatePersonDto): Promise<PersonResponseDto> {
    const person = await this.createPersonUseCase.execute({
      name: dto.name,
      birthDate: dto.birthDate
    });

    return PersonResponseDto.fromDomain(person);
  }

  @Get(':id/id')
  async findById(@Param('id', ParseUUIDPipe) id: string): Promise<PersonResponseDto | null> {
    const person = await this.findPersonByIdUseCase.execute(id);
    return person ? PersonResponseDto.fromDomain(person) : null;
  }

  @Get(':id/number')
  async findByNumber(@Param('number') number: number): Promise<PersonResponseDto | null> {
    const person = await this.findPersonByNumberUseCase.execute(number);
    return person ? PersonResponseDto.fromDomain(person) : null;
  }

  @Get('list')
  async list(@Query() query: ListPeopleQueryDto): Promise<ListPeopleResponseDto> {
    const result = await this.listPeopleUseCase.execute({
      page: query.page,
      limit: query.limit,
      name: query.name,
    });

    return ListPeopleResponseDto.fromApplication(result);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdatePersonDto,
  ): Promise<PersonResponseDto | null> {
    const person = await this.updatePersonUseCase.execute({
      id,
      name: dto.name,
      birthDate: dto.birthDate,
    });

    return person ? PersonResponseDto.fromDomain(person) : null;
  }
}