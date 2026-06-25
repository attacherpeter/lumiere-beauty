"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "../translations";

type Language = "en" | "ar";

type TranslateFn = (key: string, fallback: string) => string;

type LanguageContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslateFn;
  dir: "ltr" | "rtl";
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? window.localStorage.getItem("lumiere_lang") : null;
    const initialLang = (stored === "ar" || stored === "en") ? stored : "en";
    setLanguageState(initialLang);
    document.documentElement.lang = initialLang;
    document.documentElement.dir = initialLang === "ar" ? "rtl" : "ltr";
    setHasHydrated(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    window.localStorage.setItem("lumiere_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  const t: TranslateFn = (key, fallback) => {
    const dict = translations?.[language];
    if (!dict) return fallback;
    return dict[key] ?? fallback;
  };

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, t, dir }),
    [language]
  );

  if (!hasHydrated) return <>{children}</>;

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (ctx) return ctx;

  return {
    language: "en" as const,
    setLanguage: () => {},
    t: (_key: string, fallback: string) => fallback,
    dir: "ltr" as const,
  };
}
