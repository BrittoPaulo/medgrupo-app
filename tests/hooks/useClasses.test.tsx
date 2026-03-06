import React from "react";
import { renderHook, act } from "@testing-library/react-native";
import { useClasses } from "../../src/hooks/useClasses";
import { useClassStore } from "../../src/store/classStore";
import { SearchProvider } from "../../src/context/SearchContext";
import { SchoolClass, Shift } from "../../src/types";

jest.mock("../../src/repositories/ClassRepository", () => ({
  classRepository: {
    findBySchool: jest.fn().mockResolvedValue([
      {
        id: "1",
        name: "1 Ano A",
        shift: "morning",
        year: 2026,
        schoolId: "school-1",
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
      {
        id: "2",
        name: "2 Ano B",
        shift: "afternoon",
        year: 2026,
        schoolId: "school-1",
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
      {
        id: "3",
        name: "3 Ano Noturno",
        shift: "night",
        year: 2026,
        schoolId: "school-1",
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
    ]),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
}));

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <SearchProvider>{children}</SearchProvider>
);

const makeClass = (overrides: Partial<SchoolClass> = {}): SchoolClass => ({
  id: "1",
  name: "1 Ano A",
  shift: Shift.Morning,
  year: 2026,
  schoolId: "school-1",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
  ...overrides,
});

const realFetchClasses = useClassStore.getState().fetchClasses;

describe("useClasses", () => {
  beforeEach(() => {
    useClassStore.setState({
      classes: [],
      status: "idle",
      error: null,
      currentSchoolId: null,
      fetchClasses: realFetchClasses,
    });
  });

  it("fetches classes automatically on mount when schoolId is provided", async () => {
    const { result } = renderHook(() => useClasses("school-1"), { wrapper });

    expect(result.current.isLoading).toBe(true);

    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    expect(result.current.classes).toHaveLength(3);
    expect(result.current.isLoading).toBe(false);
  });

  it("returns all classes when there is no filter", async () => {
    useClassStore.setState({
      classes: [makeClass({ id: "1" }), makeClass({ id: "2", name: "2 Ano B" })],
      status: "success",
      error: null,
      currentSchoolId: "school-1",
    });

    const { result } = renderHook(() => useClasses("school-1"), { wrapper });

    expect(result.current.classes).toHaveLength(2);
  });

  it("exposes isLoading as false when status is success", () => {
    useClassStore.setState({
      classes: [],
      status: "success",
      error: null,
      currentSchoolId: "school-1",
      fetchClasses: jest.fn(),
    });
    const { result } = renderHook(() => useClasses("school-1"), { wrapper });
    expect(result.current.isLoading).toBe(false);
  });

  it("exposes hasError as true when status is error", () => {
    useClassStore.setState({
      classes: [],
      status: "error",
      error: "Falha ao carregar",
      currentSchoolId: "school-1",
      fetchClasses: jest.fn(),
    });
    const { result } = renderHook(() => useClasses("school-1"), { wrapper });
    expect(result.current.hasError).toBe(true);
    expect(result.current.error).toBe("Falha ao carregar");
  });

  it("refetches classes when schoolId changes", async () => {
    const { classRepository } = jest.requireMock("../../src/repositories/ClassRepository");
    classRepository.findBySchool.mockClear();

    const { rerender } = renderHook(({ id }: { id: string }) => useClasses(id), {
      wrapper,
      initialProps: { id: "school-1" },
    });

    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    rerender({ id: "school-2" });

    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    expect(classRepository.findBySchool).toHaveBeenCalledWith("school-1");
    expect(classRepository.findBySchool).toHaveBeenCalledWith("school-2");
  });
});
