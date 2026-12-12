"use client";

import { useRef, type PointerEvent } from "react";

/**
 * Простые swipe-жесты на Pointer Events (без дополнительных библиотек).
 * onTap вызывается, если палец/мышь почти не сдвинулись.
 */
export function useSwipe({
  onLeft,
  onRight,
  onTap,
  threshold = 45,
}: {
  onLeft: () => void;
  onRight: () => void;
  onTap?: () => void;
  threshold?: number;
}) {
  const start = useRef<{ x: number; y: number } | null>(null);

  return {
    onPointerDown: (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      start.current = { x: e.clientX, y: e.clientY };
    },
    onPointerUp: (e: PointerEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) onLeft();
        else onRight();
      } else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
        onTap?.();
      }
    },
    onPointerCancel: () => {
      start.current = null;
    },
  };
}
