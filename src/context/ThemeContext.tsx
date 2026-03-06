import React, { createContext, useContext, ReactNode } from "react";

interface ThemeContextValue {
  colorMode: "light";
  isDark: false;
}

const ThemeContext = createContext<ThemeContextValue>({ colorMode: "light", isDark: false });

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeContext.Provider value={{ colorMode: "light", isDark: false }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
