"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Lang, LocalizedText } from "@/data/site";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("bn");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("sorolrekha_lang");
      if (saved === "bn" || saved === "en") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem("sorolrekha_lang", next);
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleLang = () => setLang(lang === "bn" ? "en" : "bn");

  const t = (text: LocalizedText) => text[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
