import { ClassRepository } from "../../src/repositories/ClassRepository";
import { Shift } from "../../src/types";

globalThis.fetch = jest.fn();

jest.mock("../../src/utils/storage", () => ({
  storage: {
    KEYS: { SCHOOLS: "SCHOOLS", CLASSES: "CLASSES" },
    getItem: jest.fn().mockResolvedValue(null),
    setItem: jest.fn().mockResolvedValue(undefined),
    removeItem: jest.fn().mockResolvedValue(undefined),
  },
}));

const makeClass = (overrides = {}) => ({
  id: "1",
  name: "1º Ano A",
  shift: Shift.Morning,
  year: 2026,
  schoolId: "school-1",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
  ...overrides,
});

const makeResponse = (body: unknown, ok = true) =>
  Promise.resolve({ ok, json: () => Promise.resolve(body) } as any);

describe("ClassRepository", () => {
  let repo: ClassRepository;

  beforeEach(() => {
    repo = new ClassRepository();
    jest.clearAllMocks();
  });

  describe("findBySchool", () => {
    it("returns classes for the school from the API", async () => {
      const classes = [makeClass()];
      (fetch as jest.Mock).mockReturnValue(makeResponse(classes));

      const result = await repo.findBySchool("school-1");

      expect(fetch).toHaveBeenCalledWith("/api/schools/school-1/classes");
      expect(result).toEqual(classes);
    });

    it("returns filtered cache by school when the API fails", async () => {
      const { storage } = jest.requireMock("../../src/utils/storage");
      storage.getItem.mockResolvedValueOnce([
        makeClass({ id: "1", schoolId: "school-1" }),
        makeClass({ id: "2", schoolId: "school-2" }),
      ]);
      (fetch as jest.Mock).mockRejectedValue(new Error("Network error"));

      const result = await repo.findBySchool("school-1");

      expect(result).toHaveLength(1);
      expect(result[0].schoolId).toBe("school-1");
    });

    it("returns empty array when API fails and cache is empty", async () => {
      (fetch as jest.Mock).mockRejectedValue(new Error("Network error"));

      const result = await repo.findBySchool("school-1");

      expect(result).toEqual([]);
    });
  });

  describe("findById", () => {
    it("returns the class from the API", async () => {
      const cls = makeClass();
      (fetch as jest.Mock).mockReturnValue(makeResponse(cls));

      const result = await repo.findById("1");

      expect(fetch).toHaveBeenCalledWith("/api/classes/1");
      expect(result).toEqual(cls);
    });

    it("returns null when the API returns 404", async () => {
      (fetch as jest.Mock).mockReturnValue(makeResponse({}, false));

      const result = await repo.findById("999");

      expect(result).toBeNull();
    });

    it("returns from cache when the API throws an error", async () => {
      const { storage } = jest.requireMock("../../src/utils/storage");
      storage.getItem.mockResolvedValueOnce([makeClass({ id: "1" })]);
      (fetch as jest.Mock).mockRejectedValue(new Error("Network error"));

      const result = await repo.findById("1");

      expect(result?.id).toBe("1");
    });
  });

  describe("create", () => {
    it("creates a class and returns the created object", async () => {
      const created = makeClass({ id: "new-1" });
      (fetch as jest.Mock).mockReturnValue(makeResponse(created));

      const result = await repo.create({
        name: "1º Ano A",
        shift: Shift.Morning,
        year: 2026,
        schoolId: "school-1",
      });

      expect(fetch).toHaveBeenCalledWith(
        "/api/classes",
        expect.objectContaining({ method: "POST" }),
      );
      expect(result).toEqual(created);
    });

    it("throws an error when the response is not ok", async () => {
      (fetch as jest.Mock).mockReturnValue(makeResponse({}, false));

      await expect(
        repo.create({ name: "Turma", shift: Shift.Morning, year: 2026, schoolId: "s1" }),
      ).rejects.toThrow("Falha ao criar turma");
    });
  });

  describe("update", () => {
    it("updates a class and returns the updated object", async () => {
      const updated = makeClass({ name: "1º Ano A Atualizado" });
      (fetch as jest.Mock).mockReturnValue(makeResponse(updated));

      const result = await repo.update("1", { name: "1º Ano A Atualizado" });

      expect(fetch).toHaveBeenCalledWith(
        "/api/classes/1",
        expect.objectContaining({ method: "PATCH" }),
      );
      expect(result.name).toBe("1º Ano A Atualizado");
    });

    it("throws an error when the response is not ok", async () => {
      (fetch as jest.Mock).mockReturnValue(makeResponse({}, false));

      await expect(repo.update("1", { name: "X" })).rejects.toThrow("Falha ao atualizar turma");
    });
  });

  describe("delete", () => {
    it("deletes the class successfully", async () => {
      (fetch as jest.Mock).mockReturnValue(makeResponse({}, true));

      await expect(repo.delete("1")).resolves.toBeUndefined();
      expect(fetch).toHaveBeenCalledWith("/api/classes/1", { method: "DELETE" });
    });

    it("throws an error when delete fails", async () => {
      (fetch as jest.Mock).mockReturnValue(makeResponse({}, false));

      await expect(repo.delete("1")).rejects.toThrow("Falha ao excluir turma");
    });
  });
});
