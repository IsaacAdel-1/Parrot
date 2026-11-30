'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { translations } from '@/data/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('ar');

  // Persist + sync <html> attributes so RTL/LTR and fonts apply globally.
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? window.localStorage.getItem('parrot-lang') : null;
    if (stored === 'ar' || stored === 'en') setLang(stored);
  }, []);

  useEffect(() => {
    const dir = translations[lang].dir;
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.documentElement.classList.toggle('font-arabic', lang === 'ar');
    if (typeof window !== 'undefined') window.localStorage.setItem('parrot-lang', lang);
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === 'ar' ? 'en' : 'ar')), []);

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, dir: t.dir, t, toggle, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
