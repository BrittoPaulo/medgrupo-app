import { SchoolRepository } from "../../src/repositories/SchoolRepository";

globalThis.fetch = jest.fn();
jest.mock("../../src/utils/storage", () => ({
  storage: {
    KEYS: { SCHOOLS: "SCHOOLS", CLASSES: "CLASSES" },
    getItem: jest.fn().mockResolvedValue(null),
    setItem: jest.fn().mockResolvedValue(undefined),
    removeItem: jest.fn().mockResolvedValue(undefined),
  },
}));

const makeResponse = (body: unknown, ok = true) =>
  Promise.resolve({
    ok,
    json: () => Promise.resolve(body),
  } as any);

describe("SchoolRepository", () => {
  let repo: SchoolRepository;

  beforeEach(() => {
    repo = new SchoolRepository();
    jest.clearAllMocks();
  });

  describe("findAll", () => {
    it("returns the school list from the API", async () => {
      const schools = [{ id: "1", name: "Escola A", address: "Rua 1" }];
      (fetch as jest.Mock).mockReturnValue(makeResponse(schools));

      const result = await repo.findAll();

      expect(fetch).toHaveBeenCalledWith("/api/schools");
      expect(result).toEqual(schools);
    });

    it("returns offline cache when the API fails", async () => {
      const { storage } = jest.requireMock("../../src/utils/storage");
      storage.getItem.mockResolvedValueOnce([
        { id: "99", name: "Cached School", address: "Offline" },
      ]);
      (fetch as jest.Mock).mockRejectedValue(new Error("Network error"));

      const result = await repo.findAll();

      expect(result[0].name).toBe("Cached School");
    });

    it("returns empty array when API fails and cache is empty", async () => {
      (fetch as jest.Mock).mockRejectedValue(new Error("Network error"));

      const result = await repo.findAll();

      expect(result).toEqual([]);
    });
  });

  describe("create", () => {
    it("creates a school and returns the created object", async () => {
      const created = { id: "2", name: "Nova Escola", address: "Av. 200" };
      (fetch as jest.Mock).mockReturnValue(makeResponse(created));

      const result = await repo.create({ name: "Nova Escola", address: "Av. 200" });

      expect(fetch).toHaveBeenCalledWith(
        "/api/schools",
        expect.objectContaining({ method: "POST" }),
      );
      expect(result).toEqual(created);
    });

    it("throws an error when the response is not ok", async () => {
      (fetch as jest.Mock).mockReturnValue(makeResponse({}, false));

      await expect(repo.create({ name: "Escola", address: "Rua" })).rejects.toThrow(
        "Falha ao criar escola",
      );
    });
  });

  describe("delete", () => {
    it("deletes the school successfully", async () => {
      (fetch as jest.Mock).mockReturnValue(makeResponse({}, true));

      await expect(repo.delete("1")).resolves.toBeUndefined();
      expect(fetch).toHaveBeenCalledWith("/api/schools/1", { method: "DELETE" });
    });

    it("throws an error when delete fails", async () => {
      (fetch as jest.Mock).mockReturnValue(makeResponse({}, false));

      await expect(repo.delete("1")).rejects.toThrow("Falha ao excluir escola");
    });
  });
});
