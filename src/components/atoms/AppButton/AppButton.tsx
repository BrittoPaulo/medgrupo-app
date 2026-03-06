import React from "react";
import { Button as GButton, ButtonText, ButtonSpinner } from "@gluestack-ui/themed";

type Variant = "solid" | "outline" | "link";
type ColorScheme = "primary" | "danger" | "success" | "muted";

interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  colorScheme?: ColorScheme;
  isLoading?: boolean;
  isDisabled?: boolean;
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
  testID?: string;
}

const COLOR_MAP: Record<ColorScheme, string> = {
  primary: "$blue600",
  danger: "$red500",
  success: "$green600",
  muted: "$trueGray500",
};

export function AppButton({
  label,
  onPress,
  variant = "solid",
  colorScheme = "primary",
  isLoading = false,
  isDisabled = false,
  fullWidth = true,
  size = "md",
  testID,
}: AppButtonProps) {
  return (
    <GButton
      testID={testID}
      onPress={!isLoading && !isDisabled ? onPress : undefined}
      size={size}
      variant={variant}
      bg={variant === "solid" ? COLOR_MAP[colorScheme] : "transparent"}
      borderColor={variant !== "link" ? COLOR_MAP[colorScheme] : "transparent"}
      opacity={isDisabled || isLoading ? 0.6 : 1}
      w={fullWidth ? "100%" : undefined}
    >
      {isLoading && <ButtonSpinner mr="$2" />}
      <ButtonText
        color={variant === "solid" ? "$white" : COLOR_MAP[colorScheme]}
        fontWeight="$semibold"
      >
        {label}
      </ButtonText>
    </GButton>
  );
}
