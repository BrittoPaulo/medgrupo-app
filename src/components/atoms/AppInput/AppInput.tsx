import React from "react";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
  FormControlError,
  FormControlErrorText,
  Input,
  InputField,
} from "@gluestack-ui/themed";

interface AppInputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  errorMessage?: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  multiline?: boolean;
  numberOfLines?: number;
  isRequired?: boolean;
}

export function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  errorMessage,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "sentences",
  multiline = false,
  numberOfLines = 1,
  isRequired = false,
}: AppInputProps) {
  const isInvalid = Boolean(errorMessage);

  return (
    <FormControl isInvalid={isInvalid} mb="$4">
      {label && (
        <FormControlLabel mb="$1">
          <FormControlLabelText fontWeight="$medium">
            {label}
            {isRequired && <FormControlLabelText color="$red500"> *</FormControlLabelText>}
          </FormControlLabelText>
        </FormControlLabel>
      )}
      <Input borderRadius="$lg" h={multiline ? undefined : "$12"}>
        <InputField
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          numberOfLines={numberOfLines}
          py={multiline ? "$3" : undefined}
        />
      </Input>
      {isInvalid && (
        <FormControlError>
          <FormControlErrorText>{errorMessage}</FormControlErrorText>
        </FormControlError>
      )}
    </FormControl>
  );
}
