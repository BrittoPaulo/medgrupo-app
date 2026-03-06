import { renderHook, act } from "@testing-library/react-native";
import { useClassStore } from "../../src/store/classStore";
import { SchoolClass, Shift } from "../../src/types";

const makeClass = (overrides: Partial<SchoolClass> = {}): SchoolClass => ({
  id: "1",
  name: "1º Ano A",
  shift: Shift.Morning,
  year: 2026,
  schoolId: "school-1",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
  ...overrides,
});

jest.mock("../../src/repositories/ClassRepository", () => ({
  classRepository: {
    findBySchool: jest.fn().mockResolvedValue([
      {
        id: "1",
        name: "1º Ano A",
        shift: "morning",
        year: 2026,
        schoolId: "school-1",
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
      {
        id: "2",
        name: "2º Ano B",
        shift: "afternoon",
        year: 2026,
        schoolId: "school-1",
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
    ]),
    create: jest.fn().mockResolvedValue({
      id: "3",
      name: "3º Ano C",
      shift: "morning",
      year: 2026,
      schoolId: "school-1",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    }),
    update: jest.fn().mockImplementation(async (id: string, data: Partial<SchoolClass>) => ({
      id,
      shift: "morning",
      year: 2026,
      schoolId: "school-1",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
      ...data,
    })),
    delete: jest.fn().mockResolvedValue(undefined),
  },
}));

describe("classStore", () => {
  beforeEach(() => {
    useClassStore.setState({
      classes: [],
      status: "idle",
      error: null,
      currentSchoolId: null,
    });
  });

  it("fetchClasses populates the class list", async () => {
    const { result } = renderHook(() => useClassStore());

    await act(async () => {
      await result.current.fetchClasses("school-1");
    });

    expect(result.current.classes).toHaveLength(2);
    expect(result.current.classes[0].name).toBe("1º Ano A");
    expect(result.current.status).toBe("success");
    expect(result.current.currentSchoolId).toBe("school-1");
  });

  it("fetchClasses sets status to loading while fetching", async () => {
    const { result } = renderHook(() => useClassStore());

    let loadingStatus: string | undefined;
    const { classRepository } = jest.requireMock("../../src/repositories/ClassRepository");
    classRepository.findBySchool.mockImplementationOnce(() => {
      loadingStatus = useClassStore.getState().status;
      return Promise.resolve([]);
    });

    await act(async () => {
      await result.current.fetchClasses("school-1");
    });

    expect(loadingStatus).toBe("loading");
  });

  it("addClass adds a class to the list", async () => {
    const { result } = renderHook(() => useClassStore());

    await act(async () => {
      await result.current.addClass({
        name: "3º Ano C",
        shift: Shift.Morning,
        year: 2026,
        schoolId: "school-1",
      });
    });

    expect(result.current.classes[0].name).toBe("3º Ano C");
  });

  it("editClass updates an existing class", async () => {
    useClassStore.setState({
      classes: [makeClass()],
      status: "success",
      error: null,
      currentSchoolId: "school-1",
    });

    const { result } = renderHook(() => useClassStore());

    await act(async () => {
      await result.current.editClass("1", { name: "1º Ano A Atualizado" });
    });

    expect(result.current.classes[0].name).toBe("1º Ano A Atualizado");
  });

  it("removeClass removes a class from the list", async () => {
    useClassStore.setState({
      classes: [makeClass({ id: "1" }), makeClass({ id: "2", name: "2º Ano B" })],
      status: "success",
      error: null,
      currentSchoolId: "school-1",
    });

    const { result } = renderHook(() => useClassStore());

    await act(async () => {
      await result.current.removeClass("1");
    });

    expect(result.current.classes).toHaveLength(1);
    expect(result.current.classes[0].id).toBe("2");
  });

  it("getClassById returns the correct class", () => {
    useClassStore.setState({
      classes: [makeClass({ id: "1" }), makeClass({ id: "2", name: "2º Ano B" })],
      status: "success",
      error: null,
      currentSchoolId: "school-1",
    });

    const { result } = renderHook(() => useClassStore());

    expect(result.current.getClassById("2")?.name).toBe("2º Ano B");
  });

  it("getClassById returns undefined for a non-existent id", () => {
    useClassStore.setState({ classes: [], status: "success", error: null, currentSchoolId: null });
    const { result } = renderHook(() => useClassStore());

    expect(result.current.getClassById("999")).toBeUndefined();
  });

  it("reset clears the entire state", () => {
    useClassStore.setState({
      classes: [makeClass()],
      status: "success",
      error: "algum erro",
      currentSchoolId: "school-1",
    });

    const { result } = renderHook(() => useClassStore());
    act(() => result.current.reset());

    expect(result.current.classes).toHaveLength(0);
    expect(result.current.status).toBe("idle");
    expect(result.current.error).toBeNull();
    expect(result.current.currentSchoolId).toBeNull();
  });
});
