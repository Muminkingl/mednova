"use client";

import * as React from "react";
import en from "@/dictionaries/en";
import ar from "@/dictionaries/ar";
import ku from "@/dictionaries/ku";
import type { Dictionary } from "@/dictionaries/en";

export type Locale = "en" | "ar" | "ku";

export const locales: {
  value: Locale;
  label: string;
  short: string;
  flag: string;
  dir: "ltr" | "rtl";
}[] = [
  { value: "en", label: "English", short: "EN", flag: "/usa.svg", dir: "ltr" },
  { value: "ar", label: "العربية", short: "AR", flag: "/arabic.svg", dir: "rtl" },
  { value: "ku", label: "کوردی", short: "KU", flag: "/kurdish.svg", dir: "rtl" },
];

const dictionaries: Record<Locale, Dictionary> = { en, ar, ku };

type LanguageContextValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: Dictionary;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = React.createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "mednova-locale";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>("en");

  React.useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored && stored in dictionaries) setLocaleState(stored);
  }, []);

  React.useEffect(() => {
    const dir = locale === "en" ? "ltr" : "rtl";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale]);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = React.useMemo(
    () => ({
      locale,
      dir: (locale === "en" ? "ltr" : "rtl") as "ltr" | "rtl",
      t: dictionaries[locale],
      setLocale,
    }),
    [locale, setLocale]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = React.useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
