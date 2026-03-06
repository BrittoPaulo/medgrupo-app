import React from "react";
import { renderHook, act } from "@testing-library/react-native";
import { SearchProvider, useSearch } from "../../src/context/SearchContext";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <SearchProvider>{children}</SearchProvider>
);

describe("SearchContext", () => {
  it("initializes with an empty query", () => {
    const { result } = renderHook(() => useSearch(), { wrapper });

    expect(result.current.query).toBe("");
  });

  it("setQuery updates the query", () => {
    const { result } = renderHook(() => useSearch(), { wrapper });

    act(() => result.current.setQuery("escola alfa"));

    expect(result.current.query).toBe("escola alfa");
  });

  it("clear resets the query to an empty string", () => {
    const { result } = renderHook(() => useSearch(), { wrapper });

    act(() => result.current.setQuery("alguma busca"));
    act(() => result.current.clear());

    expect(result.current.query).toBe("");
  });

  it("throws an error when used outside SearchProvider", () => {
    const spy = jest.spyOn(console, "error").mockImplementation(() => {});

    expect(() => renderHook(() => useSearch())).toThrow(
      "useSearch deve ser usado dentro de SearchProvider",
    );

    spy.mockRestore();
  });
});
