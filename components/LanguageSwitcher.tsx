"use client";

import { LOCALES } from "@/locales";
import { useLanguage } from "./providers/LanguageProvider";

/** Переключатель KZ / RU с плавно скользящей «таблеткой» */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage();
  const index = LOCALES.indexOf(locale);
  return (
    <div
      role="radiogroup"
      aria-label={t.common.languageLabel}
      className={`relative grid grid-cols-2 rounded-full border-2 border-ink bg-white p-0.5 shadow-[0_3px_0_0_var(--color-ink)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-sun transition-transform duration-300 ease-[var(--ease-bounce)]"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {LOCALES.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={t.common.languageNames[l]}
            onClick={() => setLocale(l)}
            className={`relative min-h-9 min-w-11 rounded-full px-2.5 text-sm font-extrabold transition-[color,transform] duration-200 active:scale-90 ${active ? "text-ink" : "text-ink-soft hover:text-ink"}`}
          >
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
