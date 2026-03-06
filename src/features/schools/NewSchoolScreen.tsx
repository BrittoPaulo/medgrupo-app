import React from "react";
import { router } from "expo-router";
import { useSchools } from "@hooks/useSchools";
import { SchoolForm } from "@organisms/SchoolForm";
import { CreateSchoolDTO } from "@/types";

export function NewSchoolScreen() {
  const { addSchool } = useSchools();

  const handleSubmit = async (data: CreateSchoolDTO | Partial<CreateSchoolDTO>) => {
    await addSchool(data as CreateSchoolDTO);
    router.back();
  };

  return <SchoolForm onSubmit={handleSubmit} submitLabel="Criar Escola" />;
}
