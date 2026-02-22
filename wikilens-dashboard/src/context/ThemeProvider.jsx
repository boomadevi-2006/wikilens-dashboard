import { useEffect, useState } from 'react';
import { ThemeContext } from './themeContext.js';

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('wikilens:theme') || 'dark');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('wikilens:theme', theme);
  }, [theme]);
  const value = {
    theme,
    setTheme,
    toggle: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
  };
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export default ThemeProvider;
export { ThemeProvider };
