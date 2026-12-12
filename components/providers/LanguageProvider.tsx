"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { DEFAULT_LOCALE, LANG_STORAGE_KEY, dictionaries, type Dictionary, type Locale } from "@/locales";



/* Небольшое внешнее хранилище: язык читается из localStorage только на клиенте. */
let current: Locale | null = null;
const listeners = new Set<() => void>();

function readLocale(): Locale {
  if (current) return current;
  try {
    current = window.localStorage.getItem(LANG_STORAGE_KEY) === "ru" ? "ru" : "kz";
  } catch {
    current = DEFAULT_LOCALE;
  }
  return current;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === LANG_STORAGE_KEY) {
      current = e.newValue === "ru" ? "ru" : "kz";
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

type LanguageContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, () => DEFAULT_LOCALE);

  const setLocale = useCallback((next: Locale) => {
    current = next;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* localStorage недоступен — язык сохранится до перезагрузки страницы */
    }
    listeners.forEach((l) => l());
  }, []);

  useEffect(() => {
    const t = dictionaries[locale];
    const root = document.documentElement;
    root.lang = t.meta.htmlLang;
    root.dataset.lang = locale;
    document.title = t.meta.title;
    // Снимаем скрытие страницы (см. inline-скрипт в layout), когда отрисован сохранённый язык.
    if (locale === readLocale()) root.classList.remove("lang-pending");
  }, [locale]);

  const value = useMemo(() => ({ locale, t: dictionaries[locale], setLocale }), [locale, setLocale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
