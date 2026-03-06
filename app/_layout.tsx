import React from "react";
import { Stack } from "expo-router";
import { GluestackUIProvider } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";
import { SearchProvider } from "../src/context/SearchContext";
import { ThemeProvider } from "../src/context/ThemeContext";
import { makeServer } from "../src/api/server";

if (process.env.NODE_ENV !== "test") {
  makeServer({ environment: "development" });
}

function AppNavigator() {
  return (
    <GluestackUIProvider config={config} colorMode="light">
      <SearchProvider>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: "#09033e" },
            headerTintColor: "#FFFFFF",
            headerTitleStyle: { fontWeight: "bold" },
            headerBackTitle: "Voltar",
            contentStyle: { backgroundColor: "#F9FAFB" },
          }}
        >
          <Stack.Screen
            name="index"
            options={{ title: "Escolas Municipais", headerLargeTitle: true }}
          />
          <Stack.Screen
            name="school/new"
            options={{ title: "Nova Escola", presentation: "modal" }}
          />
          <Stack.Screen name="school/[id]/index" options={{ title: "Escola" }} />
          <Stack.Screen
            name="school/[id]/edit"
            options={{ title: "Editar Escola", presentation: "modal" }}
          />
          <Stack.Screen
            name="school/[id]/class/new"
            options={{ title: "Nova Turma", presentation: "modal" }}
          />
          <Stack.Screen
            name="school/[id]/class/[classId]/edit"
            options={{ title: "Editar Turma", presentation: "modal" }}
          />
        </Stack>
      </SearchProvider>
    </GluestackUIProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppNavigator />
    </ThemeProvider>
  );
}
