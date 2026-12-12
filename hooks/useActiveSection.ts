"use client";

import { useEffect, useState } from "react";

/** Возвращает id секции, которая сейчас находится в верхней части экрана. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const update = () => {
      const marker = window.innerHeight * 0.35;
      let found: string | null = null;
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) found = el.id;
      }
      // Внизу страницы подсвечиваем последнюю секцию
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        found = elements[elements.length - 1].id;
      }
      setActive(found);
    };

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);

  return active;
}
