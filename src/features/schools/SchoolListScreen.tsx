import React, { useState, useCallback } from "react";
import { Box, FlatList, Pressable, Icon, AddIcon } from "@gluestack-ui/themed";
import { router } from "expo-router";
import { useSchools } from "@hooks/useSchools";
import { SearchBar } from "@molecules/SearchBar";
import { SchoolCard } from "@molecules/SchoolCard";
import { EmptyState } from "@molecules/EmptyState";
import { ConfirmDialog } from "@molecules/ConfirmDialog";
import { LoadingSpinner } from "@atoms/LoadingSpinner";
import { School } from "@/types";

export function SchoolListScreen() {
  const { schools, isLoading, hasError, error, removeSchool } = useSchools();
  const [deleteTarget, setDeleteTarget] = useState<School | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await removeSchool(deleteTarget.id);
    } finally {
      setIsDeleting(false);
      setDeleteTarget(null);
    }
  }, [deleteTarget, removeSchool]);

  if (isLoading) return <LoadingSpinner message="Carregando escolas..." />;

  if (hasError) {
    return (
      <EmptyState
        title="Erro ao carregar"
        description={error ?? "Tente novamente"}
        actionLabel="Tentar novamente"
        onAction={() => router.replace("/")}
      />
    );
  }

  return (
    <Box flex={1} bg="$trueGray50">
      <Box px="$4" pt="$4">
        <SearchBar placeholder="Buscar escola por nome ou endereço..." />
      </Box>

      <FlatList
        data={schools}
        keyExtractor={(item) => (item as School).id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
        ListEmptyComponent={
          <EmptyState
            title="Nenhuma escola encontrada"
            description="Adicione uma escola clicando no botão abaixo"
          />
        }
        renderItem={({ item }) => {
          const school = item as School;
          return (
            <SchoolCard
              school={school}
              classCount={school.classCount}
              onPress={() => router.push(`/school/${school.id}`)}
              onEdit={() => router.push(`/school/${school.id}/edit`)}
              onDelete={() => setDeleteTarget(school)}
            />
          );
        }}
      />

      <Pressable
        onPress={() => router.push("/school/new")}
        position="absolute"
        bottom="$6"
        right="$6"
        bg="$blue600"
        w="$16"
        h="$16"
        borderRadius="$full"
        alignItems="center"
        justifyContent="center"
        shadowColor="$blue600"
        shadowOffset={{ width: 0, height: 4 }}
        shadowOpacity={0.4}
        shadowRadius={8}
        elevation={8}
      >
        <Icon as={AddIcon} color="$white" size="xl" />
      </Pressable>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Excluir Escola"
        message={`Tem certeza que deseja excluir "${deleteTarget?.name}"? Esta ação também excluirá todas as turmas vinculadas.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={isDeleting}
      />
    </Box>
  );
}
