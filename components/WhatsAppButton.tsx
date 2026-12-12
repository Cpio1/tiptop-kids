"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { X } from "lucide-react";
import { kindergarten, whatsappLink } from "@/config/kindergarten";
import { fill } from "@/lib/format";
import { useLanguage } from "./providers/LanguageProvider";
import { WhatsAppIcon } from "./BrandIcons";

/** Плавающая кнопка WhatsApp с выбором одного из двух номеров */
export function WhatsAppButton() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {open && (
          <m.div
            id="wa-menu"
            role="menu"
            aria-label={t.whatsapp.chooseNumber}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="w-[min(18rem,calc(100vw-2rem))] rounded-[1.5rem] border-2 border-ink bg-white p-3 shadow-[0_5px_0_0_var(--color-ink)]"
          >
            <p className="px-1 pb-2 font-display font-bold">{t.whatsapp.chooseNumber}</p>
            <ul className="grid gap-2">
              {kindergarten.phones.map((p, i) => (
                <li key={p.tel}>
                  <a
                    role="menuitem"
                    href={whatsappLink(i, t.whatsapp.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={fill(t.whatsapp.writeTo, { phone: p.display })}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-mint-soft px-3 py-2 transition-[transform,background-color] duration-150 hover:bg-mint active:scale-[0.97]"
                  >
                    <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-wa text-white">
                      <WhatsAppIcon className="h-5 w-5" />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-xs font-bold text-ink-soft">{fill(t.whatsapp.numberLabel, { n: i + 1 })}</span>
                      <span className="block font-display font-bold">{p.display}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>

      <m.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="wa-menu"
        aria-haspopup="menu"
        aria-label={open ? t.whatsapp.close : t.whatsapp.floatLabel}
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 18, delay: 0.8 }}
        whileHover={{ scale: 1.08, rotate: -8 }}
        whileTap={{ scaleX: 1.12, scaleY: 0.9 }}
        className="grid h-14 w-14 place-items-center rounded-full border-2 border-ink bg-wa text-white shadow-[0_4px_0_0_var(--color-ink),0_14px_28px_-10px_rgb(37_211_102/0.7)] sm:h-16 sm:w-16"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={open ? "x" : "wa"}
            initial={{ opacity: 0, rotate: -60, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 60, scale: 0.6 }}
            transition={{ duration: 0.16 }}
            className="grid place-items-center"
          >
            {open ? <X className="h-7 w-7 text-ink" strokeWidth={2.8} /> : <WhatsAppIcon className="h-8 w-8 sm:h-9 sm:w-9" />}
          </m.span>
        </AnimatePresence>
      </m.button>
    </div>
  );
}
