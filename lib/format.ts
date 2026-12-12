import type { Locale } from "@/locales";

/** Подстановка значений в шаблон: fill("{n} топ", { n: 4 }) */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in values ? String(values[key]) : `{${key}}`,
  );
}

/**
 * Форма слова после числа. forms: [одна, две–четыре, пять+].
 * В казахском языке форма после числительного не меняется — используются одинаковые формы.
 */
export function plural(n: number, forms: readonly string[], locale: Locale) {
  if (locale === "kz") return forms[0];
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}
