import { ListPeopleOutput } from "../use_cases/list-people.use_case.js";
import { PersonResponseDto } from "./person-response.dto.js";


export class ListPeopleResponseDto {
  items!: PersonResponseDto[];
  total!: number;
  page!: number;
  limit!: number;

  static fromApplication(output: ListPeopleOutput): ListPeopleResponseDto {
    return {
      items: output.items.map(PersonResponseDto.fromDomain),
      total: output.total,
      page: output.page,
      limit: output.limit,
    };
  }
}