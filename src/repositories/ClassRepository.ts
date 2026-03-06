import { SchoolClass, CreateClassDTO, UpdateClassDTO } from "../types";
import { IClassRepository } from "./IClassRepository";
import { storage } from "../utils/storage";

export class ClassRepository implements IClassRepository {
  async findBySchool(schoolId: string): Promise<SchoolClass[]> {
    try {
      const response = await fetch(`/api/schools/${schoolId}/classes`);
      if (!response.ok) throw new Error("Network error");
      const data: SchoolClass[] = await response.json();
      const cached = (await storage.getItem<SchoolClass[]>(storage.KEYS.CLASSES)) ?? [];
      const without = cached.filter((c) => c.schoolId !== schoolId);
      await storage.setItem(storage.KEYS.CLASSES, [...without, ...data]);
      return data;
    } catch {
      const cached = await storage.getItem<SchoolClass[]>(storage.KEYS.CLASSES);
      return cached?.filter((c) => c.schoolId === schoolId) ?? [];
    }
  }

  async findById(id: string): Promise<SchoolClass | null> {
    try {
      const response = await fetch(`/api/classes/${id}`);
      if (!response.ok) return null;
      return response.json();
    } catch {
      const cached = await storage.getItem<SchoolClass[]>(storage.KEYS.CLASSES);
      return cached?.find((c) => c.id === id) ?? null;
    }
  }

  async create(data: CreateClassDTO): Promise<SchoolClass> {
    const response = await fetch("/api/classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Falha ao criar turma");
    const created: SchoolClass = await response.json();
    const cached = (await storage.getItem<SchoolClass[]>(storage.KEYS.CLASSES)) ?? [];
    await storage.setItem(storage.KEYS.CLASSES, [...cached, created]);
    return created;
  }

  async update(id: string, data: UpdateClassDTO): Promise<SchoolClass> {
    const response = await fetch(`/api/classes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Falha ao atualizar turma");
    const updated: SchoolClass = await response.json();
    const cached = (await storage.getItem<SchoolClass[]>(storage.KEYS.CLASSES)) ?? [];
    await storage.setItem(
      storage.KEYS.CLASSES,
      cached.map((c) => (c.id === id ? updated : c)),
    );
    return updated;
  }

  async delete(id: string): Promise<void> {
    const response = await fetch(`/api/classes/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Falha ao excluir turma");
    const cached = (await storage.getItem<SchoolClass[]>(storage.KEYS.CLASSES)) ?? [];
    await storage.setItem(
      storage.KEYS.CLASSES,
      cached.filter((c) => c.id !== id),
    );
  }
}

export const classRepository = new ClassRepository();
