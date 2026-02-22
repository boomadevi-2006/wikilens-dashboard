import { createContext, useContext } from 'react';

const ThemeContext = createContext(null);

function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      theme: 'dark',
      setTheme: () => {},
      toggle: () => {},
    };
  }
  return ctx;
}

export { ThemeContext, useTheme };
