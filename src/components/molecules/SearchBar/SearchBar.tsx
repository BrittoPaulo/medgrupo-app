import React, { useRef } from "react";
import {
  HStack,
  Input,
  InputField,
  InputSlot,
  InputIcon,
  SearchIcon,
  CloseIcon,
  Pressable,
} from "@gluestack-ui/themed";
import { useSearch } from "../../../context/SearchContext";

interface SearchBarProps {
  placeholder?: string;
}

export function SearchBar({ placeholder = "Buscar..." }: SearchBarProps) {
  const { query, setQuery, clear } = useSearch();
  const inputRef = useRef(null);

  return (
    <HStack mb="$4">
      <Input flex={1} borderRadius="$xl" bg="$trueGray100" borderWidth="$0">
        <InputSlot pl="$3">
          <InputIcon as={SearchIcon} color="$trueGray400" />
        </InputSlot>
        <InputField
          ref={inputRef}
          value={query}
          onChangeText={setQuery}
          placeholder={placeholder}
          placeholderTextColor="$trueGray400"
          returnKeyType="search"
          testID="search-input"
        />
        {query.length > 0 && (
          <InputSlot pr="$3">
            <Pressable onPress={clear} testID="clear-button">
              <InputIcon as={CloseIcon} color="$trueGray400" />
            </Pressable>
          </InputSlot>
        )}
      </Input>
    </HStack>
  );
}
