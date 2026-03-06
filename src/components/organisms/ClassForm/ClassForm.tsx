import React, { useState, useCallback } from "react";
import {
  VStack,
  HStack,
  Text,
  Pressable,
  KeyboardAvoidingView,
  ScrollView,
  Box,
} from "@gluestack-ui/themed";
import { Platform } from "react-native";
import { AppInput, AppButton } from "../../atoms";
import { SchoolClass, CreateClassDTO, UpdateClassDTO, Shift, SHIFT_LABELS } from "../../../types";

interface ClassFormProps {
  schoolId: string;
  initialValues?: Partial<SchoolClass>;
  onSubmit: (data: CreateClassDTO | UpdateClassDTO) => Promise<void>;
  submitLabel?: string;
}

interface FormErrors {
  name?: string;
  year?: string;
}

export function ClassForm({
  schoolId,
  initialValues,
  onSubmit,
  submitLabel = "Salvar",
}: ClassFormProps) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [shift, setShift] = useState<Shift>(initialValues?.shift ?? Shift.Morning);
  const [year, setYear] = useState(String(initialValues?.year ?? new Date().getFullYear()));
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    if (!name.trim()) newErrors.name = "Nome da turma é obrigatório";
    const yearNum = parseInt(year, 10);
    if (isNaN(yearNum) || yearNum < 2000 || yearNum > 2100) {
      newErrors.year = "Ano letivo inválido";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [name, year]);

  const handleSubmit = useCallback(async () => {
    if (!validate()) return;
    setIsLoading(true);
    try {
      await onSubmit({
        name: name.trim(),
        shift,
        year: parseInt(year, 10),
        schoolId,
      });
    } finally {
      setIsLoading(false);
    }
  }, [name, shift, year, schoolId, onSubmit, validate]);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView>
        <VStack px="$4" py="$2">
          <AppInput
            label="Nome da Turma"
            value={name}
            onChangeText={setName}
            placeholder="Ex: 3º Ano A"
            errorMessage={errors.name}
            isRequired
            autoCapitalize="words"
          />

          <VStack mb="$4">
            <Text fontWeight="$medium" mb="$2">
              Turno <Text color="$red500">*</Text>
            </Text>
            <HStack gap="$2" flexWrap="wrap">
              {Object.values(Shift).map((s) => (
                <Pressable
                  key={s}
                  testID={`shift-${s}`}
                  onPress={() => setShift(s)}
                  flex={1}
                  minWidth="$24"
                >
                  <Box
                    py="$3"
                    borderRadius="$lg"
                    alignItems="center"
                    bg={shift === s ? "$blue600" : "$trueGray100"}
                    borderWidth="$1"
                    borderColor={shift === s ? "$blue600" : "$trueGray200"}
                  >
                    <Text
                      fontSize="$sm"
                      fontWeight="$semibold"
                      color={shift === s ? "$white" : "$trueGray600"}
                    >
                      {SHIFT_LABELS[s]}
                    </Text>
                  </Box>
                </Pressable>
              ))}
            </HStack>
          </VStack>

          <AppInput
            label="Ano Letivo"
            value={year}
            onChangeText={setYear}
            placeholder="Ex: 2026"
            errorMessage={errors.year}
            keyboardType="numeric"
            isRequired
          />

          <AppButton label={submitLabel} onPress={handleSubmit} isLoading={isLoading} />
        </VStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
