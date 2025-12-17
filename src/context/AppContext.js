import { createContext, useEffect, useState } from 'react';
import i18n from '../i18n';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // theme
  const [theme, setTheme] = useState(
    localStorage.getItem('theme') || 'light'
  );

  // language
  const [language, setLanguage] = useState(
    localStorage.getItem('lang') || 'en'
  );

  // theme effect
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.body.className = theme;
  }, [theme]);


  useEffect(() => {
    i18n.changeLanguage(language);
    localStorage.setItem('lang', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  return (
    <AppContext.Provider
      value={{ theme, setTheme, language, setLanguage }}
    >
      {children}
    </AppContext.Provider>
  );
};