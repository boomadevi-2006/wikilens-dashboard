import { createContext, useContext } from 'react';

const LanguageContext = createContext(null);

function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

export { LanguageContext, useLanguage };
