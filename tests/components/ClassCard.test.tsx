import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { Pressable } from "react-native";
import { GluestackUIProvider } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";
import { ClassCard } from "../../src/components/molecules/ClassCard";
import { SchoolClass, Shift } from "../../src/types";

const mockClass: SchoolClass = {
  id: "1",
  name: "3º Ano A",
  shift: Shift.Morning,
  year: 2026,
  schoolId: "school-1",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <GluestackUIProvider config={config}>{children}</GluestackUIProvider>
);

describe("ClassCard", () => {
  it("renders the class name", () => {
    const { getByText } = render(
      <ClassCard schoolClass={mockClass} onEdit={jest.fn()} onDelete={jest.fn()} />,
      { wrapper },
    );

    expect(getByText("3º Ano A")).toBeTruthy();
  });

  it("displays the correct shift badge", () => {
    const { getByText } = render(
      <ClassCard schoolClass={mockClass} onEdit={jest.fn()} onDelete={jest.fn()} />,
      { wrapper },
    );

    expect(getByText("Manhã")).toBeTruthy();
  });

  it("displays the academic year badge", () => {
    const { getByText } = render(
      <ClassCard schoolClass={mockClass} onEdit={jest.fn()} onDelete={jest.fn()} />,
      { wrapper },
    );

    expect(getByText("2026")).toBeTruthy();
  });

  it("calls onEdit when the edit button is pressed", () => {
    const onEdit = jest.fn();

    const { getByTestId } = render(
      <ClassCard schoolClass={mockClass} onEdit={onEdit} onDelete={jest.fn()} />,
      { wrapper },
    );

    fireEvent.press(getByTestId("edit-button"));

    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it("calls onDelete when the delete button is pressed", () => {
    const onDelete = jest.fn();

    const { getByTestId } = render(
      <ClassCard schoolClass={mockClass} onEdit={jest.fn()} onDelete={onDelete} />,
      { wrapper },
    );

    fireEvent.press(getByTestId("delete-button"));

    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
