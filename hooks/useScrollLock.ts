"use client";

import { useEffect } from "react";

let locks = 0;

/** Блокирует прокрутку страницы, пока locked = true (поддерживает вложенные блокировки). */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    if (locks === 0) {
      const scrollbar = window.innerWidth - root.clientWidth;
      root.style.setProperty("--scrollbar-comp", `${scrollbar}px`);
      root.classList.add("scroll-locked");
    }
    locks += 1;
    return () => {
      locks -= 1;
      if (locks === 0) {
        root.classList.remove("scroll-locked");
        root.style.removeProperty("--scrollbar-comp");
      }
    };
  }, [locked]);
}
