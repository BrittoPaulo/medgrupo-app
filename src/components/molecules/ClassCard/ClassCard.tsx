import React from "react";
import {
  Box,
  HStack,
  VStack,
  Text,
  Pressable,
  Icon,
  EditIcon,
  TrashIcon,
} from "@gluestack-ui/themed";
import { SchoolClass, SHIFT_LABELS } from "../../../types";
import { AppBadge } from "../../atoms";

const SHIFT_COLORS = {
  morning: "blue",
  afternoon: "orange",
  night: "gray",
} as const;

interface ClassCardProps {
  schoolClass: SchoolClass;
  onEdit: () => void;
  onDelete: () => void;
}

export function ClassCard({ schoolClass, onEdit, onDelete }: ClassCardProps) {
  return (
    <Box
      bg="$white"
      borderRadius="$xl"
      p="$4"
      mb="$3"
      shadowColor="$black"
      shadowOffset={{ width: 0, height: 2 }}
      shadowOpacity={0.08}
      shadowRadius={8}
      elevation={3}
    >
      <HStack justifyContent="space-between" alignItems="flex-start">
        <VStack flex={1} mr="$3">
          <Text fontSize="$md" fontWeight="$semibold" color="$trueGray900">
            {schoolClass.name}
          </Text>
          <HStack mt="$2" gap="$2" flexWrap="wrap">
            <AppBadge
              label={SHIFT_LABELS[schoolClass.shift]}
              color={SHIFT_COLORS[schoolClass.shift]}
            />
            <AppBadge label={String(schoolClass.year)} color="green" />
          </HStack>
        </VStack>
        <HStack gap="$2">
          <Pressable
            testID="edit-button"
            onPress={onEdit}
            p="$2"
            borderRadius="$full"
            bg="$blue50"
            hitSlop={8}
          >
            <Icon as={EditIcon} size="sm" color="$blue600" />
          </Pressable>
          <Pressable
            testID="delete-button"
            onPress={onDelete}
            p="$2"
            borderRadius="$full"
            bg="$red50"
            hitSlop={8}
          >
            <Icon as={TrashIcon} size="sm" color="$red500" />
          </Pressable>
        </HStack>
      </HStack>
    </Box>
  );
}
