"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import bnLocale from "./locales/bn.json";
import enLocale from "./locales/en.json";

export type Locale = "bn" | "en";

type TranslationData = typeof bnLocale;
type TranslationSection = keyof TranslationData;

const locales: Record<Locale, TranslationData> = {
  bn: bnLocale,
  en: enLocale,
};

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

const LOCALE_STORAGE_KEY = "family-card-locale";

interface LocaleProviderProps {
  children: React.ReactNode;
  defaultLocale?: Locale;
}

export function LocaleProvider({
  children,
  defaultLocale = "bn",
}: LocaleProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  // Load saved locale from localStorage on mount
  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale;
      if (savedLocale && (savedLocale === "bn" || savedLocale === "en")) {
        setLocaleState(savedLocale);
      }
    } catch {
      // localStorage not available (SSR or disabled)
    }
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
    } catch {
      // localStorage not available
    }
    // Update html lang attribute
    if (typeof document !== "undefined") {
      document.documentElement.lang = newLocale;
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "bn" ? "en" : "bn");
  }, [locale, setLocale]);

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale }),
    [locale, setLocale, toggleLocale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

/**
 * Hook to access and control the current locale.
 */
export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
}

/**
 * Hook to get translation function for a specific section.
 * Usage: const t = useTranslation('sidebar');
 *        t('dashboard') => "ড্যাশবোর্ড" (if locale is 'bn')
 *
 * Or without section for nested access:
 *        const t = useTranslation();
 *        t('sidebar.dashboard')
 */
export function useTranslation(section?: TranslationSection) {
  const { locale } = useLocale();
  const translations = locales[locale];

  const t = useCallback(
    (key: string, fallback?: string): string => {
      if (section) {
        // Access within a specific section
        const sectionData = translations[section] as Record<string, string>;
        return sectionData?.[key] ?? fallback ?? key;
      }

      // Support dotted path: 'sidebar.dashboard'
      const parts = key.split(".");
      let result: unknown = translations;
      for (const part of parts) {
        if (result && typeof result === "object" && part in result) {
          result = (result as Record<string, unknown>)[part];
        } else {
          return fallback ?? key;
        }
      }

      return typeof result === "string" ? result : fallback ?? key;
    },
    [locale, section, translations]
  );

  return t;
}

/**
 * Get raw translation data for a locale (useful for server components).
 */
export function getTranslations(locale: Locale = "bn"): TranslationData {
  return locales[locale];
}

/**
 * Get a specific translation value by dotted path (useful for server components).
 */
export function translate(
  locale: Locale,
  path: string,
  fallback?: string
): string {
  const translations = locales[locale];
  const parts = path.split(".");
  let result: unknown = translations;

  for (const part of parts) {
    if (result && typeof result === "object" && part in result) {
      result = (result as Record<string, unknown>)[part];
    } else {
      return fallback ?? path;
    }
  }

  return typeof result === "string" ? result : fallback ?? path;
}
