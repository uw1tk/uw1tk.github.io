import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { uiStrings } from '../data/uiStrings';

const STORAGE_KEY = 'uk-portfolio-lang';
const SUPPORTED = ['tr', 'en'];

const LanguageContext = createContext(null);

function readInitialLang() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED.includes(stored)) return stored;
  } catch {
    /* storage unavailable (private mode) — fall through */
  }
  return 'tr';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLang);

  const setLang = useCallback((next) => {
    if (!SUPPORTED.includes(next)) return;
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'tr' ? 'en' : 'tr'));
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang;
    document.title =
      lang === 'tr'
        ? 'Ümit Karakuş — Elektrik-Elektronik Mühendisliği'
        : 'Ümit Karakuş — Electrical & Electronics Engineering';
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      meta: portfolioData.meta,
      t: portfolioData.content[lang],
      ui: uiStrings[lang],
    }),
    [lang, setLang, toggleLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
