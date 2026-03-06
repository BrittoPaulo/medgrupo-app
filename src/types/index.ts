export interface School {
  id: string;
  name: string;
  address: string;
  classCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface SchoolClass {
  id: string;
  name: string;
  shift: Shift;
  year: number;
  schoolId: string;
  createdAt: string;
  updatedAt: string;
}

export enum Shift {
  Morning = "morning",
  Afternoon = "afternoon",
  Night = "night",
}

export type CreateSchoolDTO = Omit<School, "id" | "classCount" | "createdAt" | "updatedAt">;
export type UpdateSchoolDTO = Partial<CreateSchoolDTO>;

export type CreateClassDTO = Omit<SchoolClass, "id" | "createdAt" | "updatedAt">;
export type UpdateClassDTO = Partial<Omit<CreateClassDTO, "schoolId">>;

export type LoadingState = "idle" | "loading" | "success" | "error";

export interface ApiError {
  message: string;
  code?: number;
}

export const SHIFT_LABELS: Record<Shift, string> = {
  [Shift.Morning]: "Manhã",
  [Shift.Afternoon]: "Tarde",
  [Shift.Night]: "Noite",
};

export const SHIFT_OPTIONS = Object.values(Shift).map((value) => ({
  label: SHIFT_LABELS[value],
  value,
}));
