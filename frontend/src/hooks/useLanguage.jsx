import React, { createContext, useState, useContext, useEffect } from 'react';
import en from '../data/languages/en.json';
import hi from '../data/languages/hi.json';
import kn from '../data/languages/kn.json';
import te from '../data/languages/te.json';
import ur from '../data/languages/ur.json';

const dictionaries = { en, hi, kn, te, ur };

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('trustbank_lang') || 'en');
  const [userType, setUserType] = useState(() => localStorage.getItem('trustbank_userType') || 'Beginner');

  useEffect(() => {
    localStorage.setItem('trustbank_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('trustbank_userType', userType);
  }, [userType]);

  const t = (key) => {
    const dict = dictionaries[lang] || dictionaries['en'];
    return key.split('.').reduce((obj, k) => (obj && obj[k] !== undefined ? obj[k] : null), dict);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, userType, setUserType, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
