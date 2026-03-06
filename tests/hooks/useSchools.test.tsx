import React from "react";
import { renderHook, act } from "@testing-library/react-native";
import { useSchools } from "../../src/hooks/useSchools";
import { useSchoolStore } from "../../src/store/schoolStore";
import { SearchProvider } from "../../src/context/SearchContext";
import { School } from "../../src/types";

jest.mock("../../src/repositories/SchoolRepository", () => ({
  schoolRepository: {
    findAll: jest.fn().mockResolvedValue([
      {
        id: "1",
        name: "Escola Alfa",
        address: "Rua 1",
        classCount: 2,
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
      {
        id: "2",
        name: "Colegio Beta",
        address: "Rua 2",
        classCount: 1,
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
      {
        id: "3",
        name: "Instituto Gama",
        address: "Av. 3",
        classCount: 0,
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

describe("useSchools", () => {
  beforeEach(() => {
    useSchoolStore.setState({ schools: [], status: "idle", error: null });
  });

  it("fetches schools automatically when status is idle", async () => {
    const { result } = renderHook(() => useSchools(), { wrapper });

    expect(result.current.isLoading).toBe(true);

    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    expect(result.current.schools).toHaveLength(3);
    expect(result.current.isLoading).toBe(false);
  });

  it("returns all schools when there is no filter", async () => {
    useSchoolStore.setState({
      schools: [
        {
          id: "1",
          name: "Escola Alfa",
          address: "Rua 1",
          classCount: 2,
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z",
        },
        {
          id: "2",
          name: "Colegio Beta",
          address: "Rua 2",
          classCount: 1,
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z",
        },
      ] as School[],
      status: "success",
      error: null,
    });

    const { result } = renderHook(() => useSchools(), { wrapper });

    expect(result.current.schools).toHaveLength(2);
  });

  it("does not refetch when status is already success", async () => {
    const { schoolRepository } = jest.requireMock("../../src/repositories/SchoolRepository");
    schoolRepository.findAll.mockClear();

    useSchoolStore.setState({
      schools: [
        {
          id: "1",
          name: "Escola Alfa",
          address: "Rua 1",
          classCount: 2,
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z",
        },
      ] as School[],
      status: "success",
      error: null,
    });

    renderHook(() => useSchools(), { wrapper });

    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    expect(schoolRepository.findAll).not.toHaveBeenCalled();
  });
});
