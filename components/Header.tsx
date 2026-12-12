"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SECTION_IDS } from "@/lib/sections";
import { whatsappLink, kindergarten } from "@/config/kindergarten";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useScrolled } from "@/hooks/useScrolled";
import { useLanguage } from "./providers/LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./BrandIcons";
import { Deco, Star } from "./DecorativeShapes";

const NAV_COLORS = ["bg-sky", "bg-tangerine", "bg-mint", "bg-lilac", "bg-bubble", "bg-sun", "bg-sky"];

export function Header() {
  const { t } = useLanguage();
  const scrolled = useScrolled();
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  useScrollLock(open);

  // Закрываем меню клавишей Escape и при расширении экрана до десктопа
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1280px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const enrollHref = whatsappLink(0, t.whatsapp.message);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open
          ? "bg-cream/85 shadow-[0_10px_30px_-18px_rgb(41_51_77/0.45)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 font-bold text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-3"
      >
        {t.common.skipToContent}
      </a>

      <div className="container-page flex h-full items-center justify-between gap-3">
        <a
          href="#home"
          aria-label={t.common.logoHome}
          onClick={() => setOpen(false)}
          className="group shrink-0 rounded-2xl transition-transform duration-200 hover:-rotate-2 active:scale-95"
        >
          <span className="hidden sm:block">
            <Logo />
          </span>
          <span className="sm:hidden">
            <Logo compact />
          </span>
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {SECTION_IDS.map((id, i) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative isolate block rounded-full px-3 py-2 text-[0.95rem] font-bold whitespace-nowrap transition-colors duration-200 ${
                      isActive ? "text-ink" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 -z-10 rounded-full border-2 border-ink ${NAV_COLORS[i]} transition-[opacity,transform] duration-300 ease-[var(--ease-bounce)] ${
                        isActive ? "scale-100 opacity-100" : "scale-75 opacity-0"
                      }`}
                    />
                    {t.nav[id]}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <a
            href={enrollHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-toy hidden min-h-10 bg-wa px-4 py-2 text-[0.95rem] text-ink sm:inline-flex"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t.common.enroll}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.common.closeMenu : t.common.openMenu}
            className="grid h-11 w-11 place-items-center rounded-2xl border-2 border-ink bg-white shadow-[0_3px_0_0_var(--color-ink)] transition-transform duration-150 active:translate-y-0.5 active:scale-95 xl:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={open ? "x" : "menu"}
                initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="grid place-items-center"
              >
                {open ? <X className="h-6 w-6" strokeWidth={2.6} /> : <Menu className="h-6 w-6" strokeWidth={2.6} />}
              </m.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <m.div
              key="backdrop"
              className="fixed inset-x-0 bottom-0 top-[var(--header-h)] bg-ink/30 xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <m.nav
              key="panel"
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -16, scaleY: 0.96 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -12, scaleY: 0.97 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top" }}
              className="absolute inset-x-3 top-[calc(var(--header-h)-4px)] max-h-[calc(100dvh-var(--header-h)-16px)] overflow-y-auto overscroll-contain rounded-[1.75rem] border-2 border-ink bg-cream p-4 shadow-[0_6px_0_0_var(--color-ink)] xl:hidden"
            >
              <Star color="sun" className="pointer-events-none absolute -right-1 -top-1 h-10 w-10 rotate-12" />
              <Deco name="balloon" size={56} className="pointer-events-none absolute bottom-24 right-3 h-12 w-12 opacity-90" rotate={10} />
              <ul className="grid gap-2 sm:grid-cols-2">
                {SECTION_IDS.map((id, i) => (
                  <m.li
                    key={id}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.24 }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === id ? "location" : undefined}
                      className="flex min-h-12 items-center gap-3 rounded-2xl border-2 border-ink bg-white px-4 py-2 text-lg font-bold transition-transform duration-150 active:scale-[0.97]"
                    >
                      <span aria-hidden="true" className={`h-4 w-4 shrink-0 rounded-md border-2 border-ink ${NAV_COLORS[i]} ${active === id ? "rotate-45" : ""} transition-transform`} />
                      {t.navFull[id]}
                    </a>
                  </m.li>
                ))}
              </ul>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {kindergarten.phones.map((p, i) => (
                  <a
                    key={p.tel}
                    href={whatsappLink(i, t.whatsapp.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.whatsapp.writeTo.replace("{phone}", p.display)}
                    className="btn-toy w-full bg-wa text-ink"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    {p.display}
                  </a>
                ))}
              </div>
            </m.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
