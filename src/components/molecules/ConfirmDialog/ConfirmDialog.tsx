import React from "react";
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
  Heading,
  Text,
  HStack,
  Box,
} from "@gluestack-ui/themed";
import { AppButton } from "../../atoms";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel = "Excluir",
  cancelLabel = "Cancelar",
  onConfirm,
  onCancel,
  isLoading = false,
}: ConfirmDialogProps) {
  return (
    <AlertDialog isOpen={isOpen} onClose={onCancel}>
      <AlertDialogBackdrop />
      <AlertDialogContent mx="$4" borderRadius="$xl">
        <AlertDialogHeader>
          <Heading size="md">{title}</Heading>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Text fontSize="$sm" color="$trueGray600">
            {message}
          </Text>
        </AlertDialogBody>
        <AlertDialogFooter>
          <HStack gap="$3" w="$full" flexWrap="wrap">
            <Box flex={1} minWidth="$24">
              <AppButton
                testID="cancel-button"
                label={cancelLabel}
                onPress={onCancel}
                variant="outline"
                colorScheme="muted"
              />
            </Box>
            <Box flex={1} minWidth="$24">
              <AppButton
                testID="confirm-button"
                label={confirmLabel}
                onPress={onConfirm}
                colorScheme="danger"
                isLoading={isLoading}
              />
            </Box>
          </HStack>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
