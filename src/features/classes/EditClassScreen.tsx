import React from "react";
import { router, useLocalSearchParams } from "expo-router";
import { useClasses } from "@hooks/useClasses";
import { ClassForm } from "@organisms/ClassForm";
import { EmptyState } from "@molecules/EmptyState";
import { UpdateClassDTO } from "@/types";

export function EditClassScreen() {
  const { id: schoolId, classId } = useLocalSearchParams<{
    id: string;
    classId: string;
  }>();
  const { getClassById, editClass } = useClasses(schoolId!);
  const schoolClass = getClassById(classId!);

  if (!schoolClass) {
    return (
      <EmptyState
        title="Turma não encontrada"
        actionLabel="Voltar"
        onAction={() => router.back()}
      />
    );
  }

  const handleSubmit = async (data: UpdateClassDTO) => {
    await editClass(classId!, data);
    router.back();
  };

  return (
    <ClassForm
      schoolId={schoolId!}
      initialValues={schoolClass}
      onSubmit={handleSubmit}
      submitLabel="Salvar Alterações"
    />
  );
}
