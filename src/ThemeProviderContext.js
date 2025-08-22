import { createContext} from 'react';

const initialState = {
  theme: { mode: 'dark' },
  setTheme: () => null
};

const ThemeProviderContext = createContext(initialState);

export default ThemeProviderContext
