import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { GluestackUIProvider } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";
import { ClassForm } from "../../src/components/organisms/ClassForm";
import { Shift } from "../../src/types";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <GluestackUIProvider config={config}>{children}</GluestackUIProvider>
);

describe("ClassForm", () => {
  it("renders the class name field", () => {
    const { getByPlaceholderText } = render(
      <ClassForm schoolId="school-1" onSubmit={jest.fn()} />,
      { wrapper },
    );

    expect(getByPlaceholderText("Ex: 3º Ano A")).toBeTruthy();
  });

  it("renders the academic year field", () => {
    const currentYear = String(new Date().getFullYear());
    const { getByDisplayValue } = render(<ClassForm schoolId="school-1" onSubmit={jest.fn()} />, {
      wrapper,
    });

    expect(getByDisplayValue(currentYear)).toBeTruthy();
  });

  it("shows a validation error when name is empty on submit", async () => {
    const onSubmit = jest.fn();
    const { getByText } = render(
      <ClassForm schoolId="school-1" onSubmit={onSubmit} submitLabel="Salvar" />,
      { wrapper },
    );

    fireEvent.press(getByText("Salvar"));

    await waitFor(() => {
      expect(getByText("Nome da turma é obrigatório")).toBeTruthy();
    });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("shows a validation error when the academic year is invalid", async () => {
    const onSubmit = jest.fn();
    const { getByText, getByPlaceholderText, getByDisplayValue } = render(
      <ClassForm schoolId="school-1" onSubmit={onSubmit} submitLabel="Salvar" />,
      { wrapper },
    );

    fireEvent.changeText(getByPlaceholderText("Ex: 3º Ano A"), "1º Ano A");
    fireEvent.changeText(getByDisplayValue(String(new Date().getFullYear())), "abc");
    fireEvent.press(getByText("Salvar"));

    await waitFor(() => {
      expect(getByText("Ano letivo inválido")).toBeTruthy();
    });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("calls onSubmit with correct data when the form is valid", async () => {
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    const { getByText, getByPlaceholderText, getByDisplayValue } = render(
      <ClassForm schoolId="school-1" onSubmit={onSubmit} submitLabel="Salvar" />,
      { wrapper },
    );

    fireEvent.changeText(getByPlaceholderText("Ex: 3º Ano A"), "2º Ano B");
    const yearField = getByDisplayValue(String(new Date().getFullYear()));
    fireEvent.changeText(yearField, "2026");
    fireEvent.press(getByText("Salvar"));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "2º Ano B",
          shift: Shift.Morning,
          year: 2026,
          schoolId: "school-1",
        }),
      );
    });
  });

  it("pre-fills fields with initial values in edit mode", () => {
    const { getByDisplayValue } = render(
      <ClassForm
        schoolId="school-1"
        initialValues={{ name: "4º Ano C", shift: Shift.Afternoon, year: 2025 }}
        onSubmit={jest.fn()}
      />,
      { wrapper },
    );

    expect(getByDisplayValue("4º Ano C")).toBeTruthy();
    expect(getByDisplayValue("2025")).toBeTruthy();
  });

  it("selects the shift when an option is pressed", () => {
    const { getByTestId, getByText } = render(
      <ClassForm schoolId="school-1" onSubmit={jest.fn()} />,
      { wrapper },
    );

    fireEvent.press(getByTestId("shift-afternoon"));

    expect(getByText("Tarde")).toBeTruthy();
  });
});
