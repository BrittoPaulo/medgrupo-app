import React from "react";
import { router, useLocalSearchParams } from "expo-router";
import { useSchools } from "@hooks/useSchools";
import { SchoolForm } from "@organisms/SchoolForm";
import { EmptyState } from "@molecules/EmptyState";
import { UpdateSchoolDTO } from "@/types";

export function EditSchoolScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getSchoolById, editSchool } = useSchools();
  const school = getSchoolById(id!);

  if (!school) {
    return (
      <EmptyState
        title="Escola não encontrada"
        actionLabel="Voltar"
        onAction={() => router.back()}
      />
    );
  }

  const handleSubmit = async (data: UpdateSchoolDTO) => {
    await editSchool(id!, data);
    router.back();
  };

  return (
    <SchoolForm initialValues={school} onSubmit={handleSubmit} submitLabel="Salvar Alterações" />
  );
}
