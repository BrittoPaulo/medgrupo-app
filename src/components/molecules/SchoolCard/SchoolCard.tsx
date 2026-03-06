import React from "react";
import { Box, HStack, VStack, Text, Pressable, Icon } from "@gluestack-ui/themed";
import { Trash2, SquarePen } from "lucide-react-native";
import { School } from "../../../types";
import { AppBadge } from "../../atoms";

interface SchoolCardProps {
  school: School;
  classCount: number;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function SchoolCard({ school, classCount, onPress, onEdit, onDelete }: SchoolCardProps) {
  return (
    <Pressable onPress={onPress} mb="$3" testID="school-card">
      <Box
        bg="$white"
        borderRadius="$xl"
        p="$4"
        shadowColor="$black"
        shadowOffset={{ width: 0, height: 2 }}
        shadowOpacity={0.08}
        shadowRadius={8}
        elevation={3}
      >
        <HStack justifyContent="space-between" alignItems="flex-start">
          <VStack flex={1} mr="$3">
            <Text fontSize="$md" fontWeight="$semibold" color="$trueGray900" numberOfLines={1}>
              {school.name}
            </Text>
            <Text fontSize="$sm" color="$trueGray500" mt="$1" numberOfLines={2}>
              {school.address}
            </Text>
            <HStack mt="$2">
              <AppBadge
                label={`${classCount} ${classCount === 1 ? "turma" : "turmas"}`}
                color="blue"
              />
            </HStack>
          </VStack>
          <HStack gap="$2">
            <Pressable testID="edit-button" onPress={onEdit} p="$2" borderRadius="$full" bg="$blue50" hitSlop={8}>
              <Icon as={SquarePen} size="sm" color="$blue600" />
            </Pressable>
            <Pressable testID="delete-button" onPress={onDelete} p="$2" borderRadius="$full" bg="$red50" hitSlop={8}>
              <Icon as={Trash2} size="sm" color="$red500" />
            </Pressable>
          </HStack>
        </HStack>
      </Box>
    </Pressable>
  );
}
