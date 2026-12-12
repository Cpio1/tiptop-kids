/**
 * Префикс для статических файлов из public/.
 * На GitHub Pages сайт может находиться в подпапке (/repo-name) — тогда
 * NEXT_PUBLIC_BASE_PATH задаётся при сборке. На Vercel и собственном домене он пустой.
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export function asset(path: string) {
  return `${BASE_PATH}/${path.replace(/^\//, "")}`;
}

/** Декоративная иллюстрация из public/decorations/ */
export function deco(name: string) {
  return asset(`decorations/${name}.webp`);
}
