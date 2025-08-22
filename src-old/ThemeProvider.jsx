import { createContext, useContext, useState } from "react";

const initialState = {
  theme: { mode: "minimalist" },
  setTheme: () => null,
};

const ThemeProviderContext = createContext(initialState);

export function ThemeProvider({
  children,
  defaultTheme = { mode: "dark" },
  storageKey = "distort-ui-theme",
  ...props
}) {
  const [storedTheme, setStoredTheme] = useState(defaultTheme);

  const value = {
    theme: storedTheme,
    setTheme: (theme) => {
      setStoredTheme(theme);
    },
  };

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      <div className={`${storedTheme.mode}`} data-theme={`${storedTheme.mode}`}>
        {children}
      </div>
    </ThemeProviderContext.Provider>
  );
}

/**
 * Hook to get and set new theme throughout application
 */
export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");

  return context;
};
