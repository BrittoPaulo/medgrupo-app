import React from "react";
import { router, useLocalSearchParams } from "expo-router";
import { useClasses } from "@hooks/useClasses";
import { ClassForm } from "@organisms/ClassForm";
import { CreateClassDTO } from "@/types";

export function NewClassScreen() {
  const { id: schoolId } = useLocalSearchParams<{ id: string }>();
  const { addClass } = useClasses(schoolId!);

  const handleSubmit = async (data: CreateClassDTO | Partial<Omit<CreateClassDTO, "schoolId">>) => {
    await addClass({ ...data, schoolId: schoolId! } as CreateClassDTO);
    router.back();
  };

  return <ClassForm schoolId={schoolId!} onSubmit={handleSubmit} submitLabel="Criar Turma" />;
}
