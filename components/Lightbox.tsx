"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/config/gallery";
import { asset } from "@/lib/assets";
import { fill } from "@/lib/format";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useSwipe } from "@/hooks/useSwipe";
import { useLanguage } from "./providers/LanguageProvider";

/** Полноэкранный просмотр фотографии: Escape, стрелки, свайпы, блокировка прокрутки */
export function Lightbox({
  images,
  index,
  onClose,
  onChange,
}: {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const { t, locale } = useLanguage();
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = images.length;
  useScrollLock(open);

  const go = (dir: 1 | -1) => {
    if (index === null) return;
    onChange((index + dir + total) % total);
  };
  const swipe = useSwipe({ onLeft: () => go(1), onRight: () => go(-1) });

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previous?.focus?.();
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onChange((index + 1) % total);
      else if (e.key === "ArrowLeft") onChange((index - 1 + total) % total);
      else if (e.key === "Tab") {
        // Удерживаем фокус внутри диалога
        const dialog = document.getElementById("lightbox");
        const focusables = dialog?.querySelectorAll<HTMLElement>("button");
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total, onClose, onChange]);

  const image = index !== null ? images[index] : null;
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  if (!mounted) return null;

  // Портал в <body>: окно просмотра всегда поверх шапки и плавающих кнопок
  return createPortal(
    <AnimatePresence>
      {image && index !== null && (
        <m.div
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.lightbox}
          className="fixed inset-0 z-[80] flex flex-col bg-ink/95 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <div className="flex items-center justify-between gap-4 p-3 sm:p-5">
            <p className="rounded-full bg-white/10 px-3 py-1 font-display font-bold" aria-live="polite">
              {fill(t.gallery.counter, { current: index + 1, total })}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t.gallery.close}
              className="grid h-12 w-12 place-items-center rounded-full border-2 border-white bg-white/10 transition-transform duration-150 hover:rotate-90 active:scale-90"
            >
              <X className="h-6 w-6" strokeWidth={2.6} />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-2 pb-6 sm:px-20"
            {...swipe}
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.img
                key={image.src}
                src={asset(image.src)}
                alt={image.alt[locale]}
                width={image.width}
                height={image.height}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
                style={{ maxHeight: "calc(100dvh - 140px)" }}
                draggable={false}
              />
            </AnimatePresence>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t.gallery.prev}
                  className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-white/10 transition-transform hover:-translate-x-0.5 active:scale-90 sm:left-5 sm:grid"
                >
                  <ChevronLeft className="h-7 w-7" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t.gallery.next}
                  className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-white/10 transition-transform hover:translate-x-0.5 active:scale-90 sm:right-5 sm:grid"
                >
                  <ChevronRight className="h-7 w-7" />
                </button>
              </>
            )}
          </div>
          <p className="px-4 pb-4 text-center text-sm text-white/80 sm:pb-6">{image.alt[locale]}</p>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

const noop = () => () => {};
