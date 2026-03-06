import { SchoolClass, CreateClassDTO, UpdateClassDTO } from "../types";

export interface IClassRepository {
  findBySchool(schoolId: string): Promise<SchoolClass[]>;
  findById(id: string): Promise<SchoolClass | null>;
  create(data: CreateClassDTO): Promise<SchoolClass>;
  update(id: string, data: UpdateClassDTO): Promise<SchoolClass>;
  delete(id: string): Promise<void>;
}
