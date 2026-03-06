import React, { useState, useCallback } from "react";
import { VStack, KeyboardAvoidingView, ScrollView } from "@gluestack-ui/themed";
import { Platform } from "react-native";
import { AppInput, AppButton } from "../../atoms";
import { School, CreateSchoolDTO, UpdateSchoolDTO } from "../../../types";

interface SchoolFormProps {
  initialValues?: Partial<School>;
  onSubmit: (data: CreateSchoolDTO | UpdateSchoolDTO) => Promise<void>;
  submitLabel?: string;
}

interface FormErrors {
  name?: string;
  address?: string;
}

export function SchoolForm({ initialValues, onSubmit, submitLabel = "Salvar" }: SchoolFormProps) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [address, setAddress] = useState(initialValues?.address ?? "");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    if (!name.trim()) newErrors.name = "Nome é obrigatório";
    else if (name.trim().length < 3) newErrors.name = "Nome deve ter ao menos 3 caracteres";
    if (!address.trim()) newErrors.address = "Endereço é obrigatório";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [name, address]);

  const handleSubmit = useCallback(async () => {
    if (!validate()) return;
    setIsLoading(true);
    try {
      await onSubmit({ name: name.trim(), address: address.trim() });
    } finally {
      setIsLoading(false);
    }
  }, [name, address, onSubmit, validate]);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView>
        <VStack px="$4" py="$2">
          <AppInput
            label="Nome da Escola"
            value={name}
            onChangeText={setName}
            placeholder="Ex: E.M. Santos Dumont"
            errorMessage={errors.name}
            isRequired
            autoCapitalize="words"
          />
          <AppInput
            label="Endereço"
            value={address}
            onChangeText={setAddress}
            placeholder="Ex: Rua das Flores, 100"
            errorMessage={errors.address}
            isRequired
            multiline
            numberOfLines={2}
          />
          <AppButton label={submitLabel} onPress={handleSubmit} isLoading={isLoading} />
        </VStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
