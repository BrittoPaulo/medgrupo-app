import React, { useState, useCallback, useEffect } from "react";
import { Box, FlatList, VStack, Text, Pressable, Icon, AddIcon } from "@gluestack-ui/themed";
import { router, useLocalSearchParams, useNavigation } from "expo-router";
import { useSchools } from "@hooks/useSchools";
import { useClasses } from "@hooks/useClasses";
import { SearchBar } from "@molecules/SearchBar";
import { ClassCard } from "@molecules/ClassCard";
import { EmptyState } from "@molecules/EmptyState";
import { ConfirmDialog } from "@molecules/ConfirmDialog";
import { LoadingSpinner } from "@atoms/LoadingSpinner";
import { SchoolClass } from "@/types";

export function SchoolDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
  const { getSchoolById } = useSchools();
  const { classes, isLoading, removeClass } = useClasses(id!);

  const school = getSchoolById(id!);
  const [deleteTarget, setDeleteTarget] = useState<SchoolClass | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (school) {
      navigation.setOptions({ title: school.name });
    }
  }, [school, navigation]);

  const handleDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await removeClass(deleteTarget.id);
    } finally {
      setIsDeleting(false);
      setDeleteTarget(null);
    }
  }, [deleteTarget, removeClass]);

  if (!school) {
    return (
      <EmptyState
        title="Escola não encontrada"
        description="Esta escola pode ter sido removida"
        actionLabel="Voltar"
        onAction={() => router.back()}
      />
    );
  }

  if (isLoading) return <LoadingSpinner message="Carregando turmas..." />;

  return (
    <Box flex={1} bg="$trueGray50">
      <Box mx="$4" mt="$4" mb="$2" p="$4" bg="$white" borderRadius="$xl" elevation={2}>
        <VStack>
          <Text
            fontSize="$xs"
            color="$blue600"
            fontWeight="$semibold"
            textTransform="uppercase"
            mb="$1"
          >
            Endereço
          </Text>
          <Text fontSize="$sm" color="$trueGray700">
            {school.address}
          </Text>
          <Text fontSize="$xs" color="$trueGray400" mt="$1">
            {classes.length} {classes.length === 1 ? "turma cadastrada" : "turmas cadastradas"}
          </Text>
        </VStack>
      </Box>

      <Box px="$4" pt="$2">
        <SearchBar placeholder="Buscar turma por nome, turno ou ano..." />
      </Box>

      <FlatList
        data={classes}
        keyExtractor={(item) => (item as SchoolClass).id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
        ListEmptyComponent={
          <EmptyState
            title="Nenhuma turma cadastrada"
            description="Adicione uma turma clicando no botão abaixo"
          />
        }
        renderItem={({ item }) => {
          const schoolClass = item as SchoolClass;
          return (
            <ClassCard
              schoolClass={schoolClass}
              onEdit={() => router.push(`/school/${id}/class/${schoolClass.id}/edit`)}
              onDelete={() => setDeleteTarget(schoolClass)}
            />
          );
        }}
      />

      <Pressable
        onPress={() => router.push(`/school/${id}/class/new`)}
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
        title="Excluir Turma"
        message={`Tem certeza que deseja excluir a turma "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={isDeleting}
      />
    </Box>
  );
}
