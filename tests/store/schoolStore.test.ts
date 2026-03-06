import { renderHook, act } from "@testing-library/react-native";
import { useSchoolStore } from "../../src/store/schoolStore";
import { School } from "../../src/types";

jest.mock("../../src/repositories/SchoolRepository", () => ({
  schoolRepository: {
    findAll: jest.fn().mockResolvedValue([
      {
        id: "1",
        name: "Escola Alpha",
        address: "Rua A, 1",
        classCount: 2,
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
      {
        id: "2",
        name: "Escola Beta",
        address: "Av. B, 2",
        classCount: 0,
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
    ]),
    create: jest.fn().mockResolvedValue({
      id: "3",
      name: "Escola Nova",
      address: "Rua Nova, 3",
      classCount: 0,
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    }),
    update: jest.fn().mockImplementation(async (_id: string, data: Partial<School>) => ({
      id: _id,
      ...data,
    })),
    delete: jest.fn().mockResolvedValue(undefined),
  },
}));

describe("schoolStore", () => {
  beforeEach(() => {
    useSchoolStore.setState({ schools: [], status: "idle", error: null });
  });

  it("fetchSchools populates the school list", async () => {
    const { result } = renderHook(() => useSchoolStore());

    await act(async () => {
      await result.current.fetchSchools();
    });

    expect(result.current.schools).toHaveLength(2);
    expect(result.current.schools[0].name).toBe("Escola Alpha");
    expect(result.current.status).toBe("success");
  });

  it("addSchool adds a school to the list", async () => {
    const { result } = renderHook(() => useSchoolStore());

    await act(async () => {
      await result.current.addSchool({ name: "Escola Nova", address: "Rua Nova, 3" });
    });

    expect(result.current.schools[0].name).toBe("Escola Nova");
  });

  it("editSchool updates an existing school", async () => {
    useSchoolStore.setState({
      schools: [
        {
          id: "1",
          name: "Escola Alpha",
          address: "Rua A, 1",
          classCount: 0,
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z",
        },
      ],
      status: "success",
      error: null,
    });

    const { result } = renderHook(() => useSchoolStore());

    await act(async () => {
      await result.current.editSchool("1", { name: "Escola Alpha Atualizada" });
    });

    expect(result.current.schools[0].name).toBe("Escola Alpha Atualizada");
  });

  it("removeSchool removes a school from the list", async () => {
    useSchoolStore.setState({
      schools: [
        {
          id: "1",
          name: "Escola Alpha",
          address: "Rua A, 1",
          classCount: 0,
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z",
        },
        {
          id: "2",
          name: "Escola Beta",
          address: "Av. B, 2",
          classCount: 0,
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z",
        },
      ],
      status: "success",
      error: null,
    });

    const { result } = renderHook(() => useSchoolStore());

    await act(async () => {
      await result.current.removeSchool("1");
    });

    expect(result.current.schools).toHaveLength(1);
    expect(result.current.schools[0].id).toBe("2");
  });

  it("getSchoolById returns the correct school", () => {
    useSchoolStore.setState({
      schools: [
        {
          id: "1",
          name: "Escola Alpha",
          address: "Rua A, 1",
          classCount: 0,
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z",
        },
        {
          id: "2",
          name: "Escola Beta",
          address: "Av. B, 2",
          classCount: 0,
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z",
        },
      ],
      status: "success",
      error: null,
    });

    const { result } = renderHook(() => useSchoolStore());

    const school = result.current.getSchoolById("2");
    expect(school?.name).toBe("Escola Beta");
  });

  it("getSchoolById returns undefined for a non-existent id", () => {
    useSchoolStore.setState({ schools: [], status: "success", error: null });
    const { result } = renderHook(() => useSchoolStore());

    expect(result.current.getSchoolById("999")).toBeUndefined();
  });
});
