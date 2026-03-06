import React from "react";
import { Center, Spinner, Text } from "@gluestack-ui/themed";

interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({ message = "Carregando..." }: LoadingSpinnerProps) {
  return (
    <Center flex={1} py="$10">
      <Spinner size="large" color="$blue600" />
      <Text mt="$3" color="$trueGray500" fontSize="$sm">
        {message}
      </Text>
    </Center>
  );
}
