import React from "react";
import { Center, Icon, Text } from "@gluestack-ui/themed";
import { AppButton } from "../../atoms";
import { University } from "lucide-react-native";
interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <Center flex={1} py="$16" px="$6">
      <Icon as={University} size={48} color="#9ca3af" />
      <Text fontSize="$lg" fontWeight="$semibold" color="$trueGray700" textAlign="center">
        {title}
      </Text>
      {description && (
        <Text fontSize="$sm" color="$trueGray400" mt="$2" textAlign="center">
          {description}
        </Text>
      )}
      {actionLabel && onAction && (
        <Center mt="$6" w="$full">
          <AppButton label={actionLabel} onPress={onAction} fullWidth={false} />
        </Center>
      )}
    </Center>
  );
}
