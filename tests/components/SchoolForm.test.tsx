import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { GluestackUIProvider } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";
import { SchoolForm } from "../../src/components/organisms/SchoolForm";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <GluestackUIProvider config={config}>{children}</GluestackUIProvider>
);

describe("SchoolForm", () => {
  it("renders name and address fields", () => {
    const { getByPlaceholderText } = render(<SchoolForm onSubmit={jest.fn()} />, { wrapper });

    expect(getByPlaceholderText("Ex: E.M. Santos Dumont")).toBeTruthy();
    expect(getByPlaceholderText("Ex: Rua das Flores, 100")).toBeTruthy();
  });

  it("shows a validation error when name is empty on submit", async () => {
    const onSubmit = jest.fn();
    const { getByText } = render(<SchoolForm onSubmit={onSubmit} submitLabel="Salvar" />, {
      wrapper,
    });

    fireEvent.press(getByText("Salvar"));

    await waitFor(() => {
      expect(getByText("Nome é obrigatório")).toBeTruthy();
    });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("shows a validation error when name is shorter than 3 characters", async () => {
    const onSubmit = jest.fn();
    const { getByText, getByPlaceholderText } = render(
      <SchoolForm onSubmit={onSubmit} submitLabel="Salvar" />,
      { wrapper },
    );

    fireEvent.changeText(getByPlaceholderText("Ex: E.M. Santos Dumont"), "AB");
    fireEvent.press(getByText("Salvar"));

    await waitFor(() => {
      expect(getByText("Nome deve ter ao menos 3 caracteres")).toBeTruthy();
    });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("calls onSubmit with correct data when the form is valid", async () => {
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    const { getByText, getByPlaceholderText } = render(
      <SchoolForm onSubmit={onSubmit} submitLabel="Salvar" />,
      { wrapper },
    );

    fireEvent.changeText(getByPlaceholderText("Ex: E.M. Santos Dumont"), "Escola Municipal Nova");
    fireEvent.changeText(getByPlaceholderText("Ex: Rua das Flores, 100"), "Rua Principal, 500");
    fireEvent.press(getByText("Salvar"));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        name: "Escola Municipal Nova",
        address: "Rua Principal, 500",
      });
    });
  });

  it("pre-fills fields with initial values in edit mode", () => {
    const { getByDisplayValue } = render(
      <SchoolForm
        initialValues={{ name: "Escola Existente", address: "Av. Brasil, 200" }}
        onSubmit={jest.fn()}
      />,
      { wrapper },
    );

    expect(getByDisplayValue("Escola Existente")).toBeTruthy();
    expect(getByDisplayValue("Av. Brasil, 200")).toBeTruthy();
  });
});
