import { createContext, useContext } from 'react';

const LanguageContext = createContext(null);

function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: 'en',
      setLang: () => {},
    };
  }
  return ctx;
}

export { LanguageContext, useLanguage };
