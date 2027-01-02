import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Query } from "@nestjs/common";
import { CreatePersonUseCase } from "../../application/use_cases/create-person.use_case.js";
import { CreatePersonDto } from "../../application/dtos/create-person.dto.js";
import { PersonResponseDto } from "../../application/dtos/person-response.dto.js";
import { UpdatePersonUseCase } from "../../application/use_cases/update-person.use_case.js";
import { UpdatePersonDto } from "../../application/dtos/update-person.dto.js";
import { FindPersonByIdUseCase } from "../../application/use_cases/find-person-by-id.use_case.js";
import { FindPersonByNumberUseCase } from "../../application/use_cases/find-person-by-number.use_case.js";
import { ListPeopleUseCase } from "../../application/use_cases/list-people.use_case.js";
import { ListPeopleQueryDto } from "../../application/dtos/list-people.query.dto.js";
import { ListPeopleResponseDto } from "../../application/dtos/list-people-response.dto.js";
import { ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiTags } from "@nestjs/swagger";
import { ApiDomainErrorResponse } from "../../../../shared/exceptions/api-domain-reponse.error.js";
import { ApiPaginationResponse } from "../../../../shared/http/dto/api-pagination-response.dto.js";

@ApiTags('Person')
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
  @ApiOperation({ summary: 'Registrar pessoa' })
  @ApiCreatedResponse({ type: PersonResponseDto })
  @ApiDomainErrorResponse({
    status: 400,
    code: 'VALIDATION_ERROR',
    message: 'Invalid request payload',
    description: 'Erro de validação nos campos enviados',
    detailsExample: { field: 'birthDate', reason: 'invalid_date' }
  })
  @ApiDomainErrorResponse({
    status: 409,
    code: 'CONFLICT',
    message: 'Record already exists',
    description: 'Conflito de unicidade no banco'
  })
  async create(@Body() dto: CreatePersonDto): Promise<PersonResponseDto> {
    const person = await this.createPersonUseCase.execute({
      name: dto.name,
      birthDate: dto.birthDate
    });

    return PersonResponseDto.fromDomain(person);
  }

  @Get(':id/id')
  @ApiOperation({ summary: 'Encontra o usuário pelo ID' })
  @ApiParam({
    name: 'id',
    description: 'Identificador único da pessoa (UUID)',
    format: 'uuid',
    example: 'f348633d-2e5e-41ed-83f9-4768f1030aab'
  })
  @ApiOkResponse({ description: 'Pessoas encontrada', type: PersonResponseDto })
  @ApiNotFoundResponse({ description: 'Pessoa não encontrada' })
  async findById(@Param('id', ParseUUIDPipe) id: string): Promise<PersonResponseDto | null> {
    const person = await this.findPersonByIdUseCase.execute(id);
    return person ? PersonResponseDto.fromDomain(person) : null;
  }

  @Get(':id/number')
  @ApiOperation({ summary: 'Encontra o usuário pelo número' })
  @ApiParam({
    name: 'number',
    description: 'Número único da pessoa',
    format: 'number',
    example: '13'
  })
  @ApiOkResponse({ description: 'Pessoas encontrada', type: PersonResponseDto })
  @ApiNotFoundResponse({ description: 'Pessoa não encontrada' })
  async findByNumber(@Param('number') number: number): Promise<PersonResponseDto | null> {
    const person = await this.findPersonByNumberUseCase.execute(number);
    return person ? PersonResponseDto.fromDomain(person) : null;
  }

  @Get('list')
  @ApiOperation({ summary: 'Listar pessoas por filtro' })
  @ApiPaginationResponse(PersonResponseDto, 'Pessoas encontradas de acordo com os filtros')
  async list(@Query() query: ListPeopleQueryDto): Promise<ListPeopleResponseDto> {
    const result = await this.listPeopleUseCase.execute({
      page: query.page,
      limit: query.limit,
      name: query.name,
    });

    return ListPeopleResponseDto.fromApplication(result);
  }

  @Patch(':id/update')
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