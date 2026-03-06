import { School, CreateSchoolDTO, UpdateSchoolDTO } from "../types";
import { ISchoolRepository } from "./ISchoolRepository";
import { storage } from "../utils/storage";

const BASE = "/api/schools";

export class SchoolRepository implements ISchoolRepository {
  async findAll(): Promise<School[]> {
    try {
      const response = await fetch(BASE);
      if (!response.ok) throw new Error("Network error");
      const data: School[] = await response.json();
      await storage.setItem(storage.KEYS.SCHOOLS, data);
      return data;
    } catch {
      return (await storage.getItem<School[]>(storage.KEYS.SCHOOLS)) ?? [];
    }
  }

  async findById(id: string): Promise<School | null> {
    try {
      const response = await fetch(`${BASE}/${id}`);
      if (!response.ok) return null;
      return response.json();
    } catch {
      const cached = await storage.getItem<School[]>(storage.KEYS.SCHOOLS);
      return cached?.find((s) => s.id === id) ?? null;
    }
  }

  async create(data: CreateSchoolDTO): Promise<School> {
    const response = await fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Falha ao criar escola");
    const created: School = await response.json();
    const cached = (await storage.getItem<School[]>(storage.KEYS.SCHOOLS)) ?? [];
    await storage.setItem(storage.KEYS.SCHOOLS, [...cached, created]);
    return created;
  }

  async update(id: string, data: UpdateSchoolDTO): Promise<School> {
    const response = await fetch(`${BASE}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Falha ao atualizar escola");
    const updated: School = await response.json();
    const cached = (await storage.getItem<School[]>(storage.KEYS.SCHOOLS)) ?? [];
    await storage.setItem(
      storage.KEYS.SCHOOLS,
      cached.map((s) => (s.id === id ? updated : s)),
    );
    return updated;
  }

  async delete(id: string): Promise<void> {
    const response = await fetch(`${BASE}/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Falha ao excluir escola");
    const cached = (await storage.getItem<School[]>(storage.KEYS.SCHOOLS)) ?? [];
    await storage.setItem(
      storage.KEYS.SCHOOLS,
      cached.filter((s) => s.id !== id),
    );
  }
}

export const schoolRepository = new SchoolRepository();
