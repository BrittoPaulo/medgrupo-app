import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { GluestackUIProvider } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";
import { SearchBar } from "../../src/components/molecules/SearchBar";
import { useSearch } from "../../src/context/SearchContext";

jest.mock("../../src/context/SearchContext", () => ({
  useSearch: jest.fn(),
}));

const mockUseSearch = useSearch as jest.MockedFunction<typeof useSearch>;

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <GluestackUIProvider config={config}>{children}</GluestackUIProvider>
);

describe("SearchBar", () => {
  beforeEach(() => {
    mockUseSearch.mockReturnValue({ query: "", setQuery: jest.fn(), clear: jest.fn() });
  });

  it("renders input with default placeholder", () => {
    const { getByPlaceholderText } = render(<SearchBar />, { wrapper });

    expect(getByPlaceholderText("Buscar...")).toBeTruthy();
  });

  it("renders input with custom placeholder", () => {
    const { getByPlaceholderText } = render(<SearchBar placeholder="Buscar escola..." />, {
      wrapper,
    });

    expect(getByPlaceholderText("Buscar escola...")).toBeTruthy();
  });

  it("calls setQuery when typing", () => {
    const setQuery = jest.fn();
    mockUseSearch.mockReturnValue({ query: "", setQuery, clear: jest.fn() });

    const { getByTestId } = render(<SearchBar />, { wrapper });

    fireEvent.changeText(getByTestId("search-input"), "Escola Alfa");

    expect(setQuery).toHaveBeenCalledWith("Escola Alfa");
  });

  it("does not show clear button when query is empty", () => {
    mockUseSearch.mockReturnValue({ query: "", setQuery: jest.fn(), clear: jest.fn() });

    const { queryByTestId } = render(<SearchBar />, { wrapper });

    expect(queryByTestId("clear-button")).toBeNull();
  });

  it("shows clear button when query has text", () => {
    mockUseSearch.mockReturnValue({ query: "texto", setQuery: jest.fn(), clear: jest.fn() });

    const { getByTestId } = render(<SearchBar />, { wrapper });

    expect(getByTestId("clear-button", { includeHiddenElements: true })).toBeTruthy();
  });

  it("calls clear when the clear button is pressed", () => {
    const clear = jest.fn();
    mockUseSearch.mockReturnValue({ query: "Escola Alfa", setQuery: jest.fn(), clear });

    const { getByTestId } = render(<SearchBar />, { wrapper });

    fireEvent.press(getByTestId("clear-button", { includeHiddenElements: true }));

    expect(clear).toHaveBeenCalledTimes(1);
  });
});
