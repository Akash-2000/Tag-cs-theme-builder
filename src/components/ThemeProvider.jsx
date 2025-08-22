import ThemeProviderContext from "../ThemeProviderContext";
import { useState, useEffect } from "react";

const ThemeProvider = ({ defaultTheme = "colorful", children }) => {
  const [storedTheme, setStoredTheme] = useState(() => {
    return localStorage.getItem("theme") || defaultTheme;
  });

  useEffect(() => {
    localStorage.setItem("theme", storedTheme);
  }, [storedTheme]);

  const value = {
    theme: storedTheme,
    setTheme: (theme) => {
      setStoredTheme(theme);
    },
  };
  console.log(storedTheme, "my stored theme");
  return (
    <ThemeProviderContext.Provider value={value}>
      <div className={`${storedTheme}`} data-theme={`${storedTheme}`}>
        {children}
      </div>
    </ThemeProviderContext.Provider>
  );
};

export default ThemeProvider;
