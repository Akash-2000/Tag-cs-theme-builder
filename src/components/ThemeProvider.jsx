import ThemeProviderContext from "../ThemeProviderContext"
import { useState } from "react";

const ThemeProvider = ({ defaultTheme = { mode: 'colorful' }, children }) => {
    const [storedTheme, setStoredTheme] = useState(defaultTheme);

    const value = {
        theme: storedTheme,
        setTheme: (theme) => {
            setStoredTheme(theme);
        }
    };
    return (
        <ThemeProviderContext.Provider value={value}>
            <div className={`${storedTheme.mode}`} data-theme={`${storedTheme.mode}`}>{children}</div>
        </ThemeProviderContext.Provider>
    )
}

export default ThemeProvider