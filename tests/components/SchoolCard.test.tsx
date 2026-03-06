import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { GluestackUIProvider } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";
import { SchoolCard } from "../../src/components/molecules/SchoolCard";
import { School } from "../../src/types";

const mockSchool: School = {
  id: "1",
  name: "Escola Municipal Teste",
  address: "Rua das Flores, 123",
  classCount: 3,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <GluestackUIProvider config={config}>{children}</GluestackUIProvider>
);

describe("SchoolCard", () => {
  it("renders the school name and address", () => {
    const { getByText } = render(
      <SchoolCard
        school={mockSchool}
        classCount={3}
        onPress={jest.fn()}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
      { wrapper },
    );

    expect(getByText("Escola Municipal Teste")).toBeTruthy();
    expect(getByText("Rua das Flores, 123")).toBeTruthy();
  });

  it("displays class count badge in singular form", () => {
    const { getByText } = render(
      <SchoolCard
        school={mockSchool}
        classCount={1}
        onPress={jest.fn()}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
      { wrapper },
    );

    expect(getByText("1 turma")).toBeTruthy();
  });

  it("displays class count badge in plural form", () => {
    const { getByText } = render(
      <SchoolCard
        school={mockSchool}
        classCount={5}
        onPress={jest.fn()}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
      { wrapper },
    );

    expect(getByText("5 turmas")).toBeTruthy();
  });

  it("calls onPress when the card is pressed", () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <SchoolCard
        school={mockSchool}
        classCount={2}
        onPress={onPress}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
      { wrapper },
    );

    fireEvent.press(getByTestId("school-card"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("calls onEdit when the edit button is pressed", () => {
    const onEdit = jest.fn();
    const { getByTestId } = render(
      <SchoolCard
        school={mockSchool}
        classCount={2}
        onPress={jest.fn()}
        onEdit={onEdit}
        onDelete={jest.fn()}
      />,
      { wrapper },
    );

    fireEvent.press(getByTestId("edit-button"));
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it("calls onDelete when the delete button is pressed", () => {
    const onDelete = jest.fn();
    const { getByTestId } = render(
      <SchoolCard
        school={mockSchool}
        classCount={2}
        onPress={jest.fn()}
        onEdit={jest.fn()}
        onDelete={onDelete}
      />,
      { wrapper },
    );

    fireEvent.press(getByTestId("delete-button"));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
