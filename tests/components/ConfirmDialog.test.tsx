import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { GluestackUIProvider } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";
import { ConfirmDialog } from "../../src/components/molecules/ConfirmDialog";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <GluestackUIProvider config={config}>{children}</GluestackUIProvider>
);

describe("ConfirmDialog", () => {
  it("renders title and message when open", () => {
    const { getByText } = render(
      <ConfirmDialog
        isOpen={true}
        title="Excluir Escola"
        message="Tem certeza que deseja excluir?"
        onConfirm={jest.fn()}
        onCancel={jest.fn()}
      />,
      { wrapper },
    );

    expect(getByText("Excluir Escola")).toBeTruthy();
    expect(getByText("Tem certeza que deseja excluir?")).toBeTruthy();
  });

  it("renders default button labels", () => {
    const { getByTestId, getByText } = render(
      <ConfirmDialog
        isOpen={true}
        title="Excluir"
        message="Confirmar?"
        onConfirm={jest.fn()}
        onCancel={jest.fn()}
      />,
      { wrapper },
    );

    expect(getByTestId("confirm-button")).toBeTruthy();
    expect(getByTestId("cancel-button")).toBeTruthy();

    expect(getByText("Cancelar")).toBeTruthy();
  });

  it("renders custom button labels", () => {
    const { getByText } = render(
      <ConfirmDialog
        isOpen={true}
        title="Atenção"
        message="Confirmar?"
        confirmLabel="Sim, remover"
        cancelLabel="Não"
        onConfirm={jest.fn()}
        onCancel={jest.fn()}
      />,
      { wrapper },
    );

    expect(getByText("Sim, remover")).toBeTruthy();
    expect(getByText("Não")).toBeTruthy();
  });

  it("calls onConfirm when the confirm button is pressed", () => {
    const onConfirm = jest.fn();
    const { getByTestId } = render(
      <ConfirmDialog
        isOpen={true}
        title="Excluir"
        message="Confirmar?"
        onConfirm={onConfirm}
        onCancel={jest.fn()}
      />,
      { wrapper },
    );

    fireEvent.press(getByTestId("confirm-button"));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("calls onCancel when the cancel button is pressed", () => {
    const onCancel = jest.fn();
    const { getByTestId } = render(
      <ConfirmDialog
        isOpen={true}
        title="Excluir"
        message="Confirmar?"
        onConfirm={jest.fn()}
        onCancel={onCancel}
      />,
      { wrapper },
    );

    fireEvent.press(getByTestId("cancel-button"));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
