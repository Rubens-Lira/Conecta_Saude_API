import { ApiProperty } from "@nestjs/swagger";
import { ListPeopleOutput } from "../use_cases/list-people.use_case.js";
import { PersonResponseDto } from "./person-response.dto.js";


export class ListPeopleResponseDto {
  @ApiProperty({
    description: 'Pessoas encontradas de acordo com os filtros',
    type: PersonResponseDto,
    isArray: true
  })
  items!: PersonResponseDto[];

  @ApiProperty({
    description: 'Número de intems encontrados',
    example: 200,
    type: 'number'
  })
  total!: number;

  @ApiProperty({
    description: 'Página atual da paginação',
    example: 1,
    type: 'number'
  })
  page!: number;

  @ApiProperty({
    description: 'Limite de resultados por página',
    example: 20,
    type: 'number'
  })
  limit!: number;

  @ApiProperty({
    description: 'Total de páginas encontradas em relação ao limite',
    example: 10,
    type: 'number'
  })
  totalPages!: number;

  @ApiProperty({
    description: 'Verifica se existe página após a atual',
    example: true,
    type: 'boolean'
  })
  hasNextPage!: boolean

  static fromApplication(output: ListPeopleOutput): ListPeopleResponseDto {
    return {
      items: output.items.map(PersonResponseDto.fromDomain),
      total: output.total,
      page: output.page,
      limit: output.limit,
      totalPages: output.totalPages,
      hasNextPage: output.hasNextPage
    };
  }
}