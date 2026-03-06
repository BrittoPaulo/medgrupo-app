import { School, CreateSchoolDTO, UpdateSchoolDTO } from "../types";

export interface ISchoolRepository {
  findAll(): Promise<School[]>;
  findById(id: string): Promise<School | null>;
  create(data: CreateSchoolDTO): Promise<School>;
  update(id: string, data: UpdateSchoolDTO): Promise<School>;
  delete(id: string): Promise<void>;
}
