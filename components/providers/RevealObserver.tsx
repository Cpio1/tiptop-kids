"use client";

import { useEffect } from "react";

/**
 * Плавное появление элементов с атрибутом data-reveal при входе в область видимости.
 * Скрытие включается только при наличии класса .js на <html> (см. layout), поэтому
 * без JavaScript или при ошибке загрузки контент всегда остаётся видимым.
 */
export function RevealObserver() {
  useEffect(() => {
    const w = window as Window & { __revealReady?: boolean };
    w.__revealReady = true;
    const reveal = (el: Element) => el.classList.add("is-in");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(reveal);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const observeAll = () =>
      document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    observeAll();

    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
