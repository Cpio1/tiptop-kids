import { kz, type Dictionary } from "./kz";
import { ru } from "./ru";

export type Locale = "kz" | "ru";
export type { Dictionary };

export const DEFAULT_LOCALE: Locale = "kz";
export const LOCALES: Locale[] = ["kz", "ru"];
export const dictionaries: Record<Locale, Dictionary> = { kz, ru };
export const LANG_STORAGE_KEY = "tiptop-lang";
