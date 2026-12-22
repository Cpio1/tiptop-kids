"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp, Clock, MapPin } from "lucide-react";
import { kindergarten, whatsappLink } from "@/config/kindergarten";
import { SECTION_IDS } from "@/lib/sections";
import { fill } from "@/lib/format";
import { useLanguage } from "./providers/LanguageProvider";
import { Logo } from "./Logo";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./BrandIcons";
import { Star, ToyCube, Wave } from "./DecorativeShapes";

const BUILD_YEAR = new Date().getFullYear();
const noopSubscribe = () => () => {};

export function Footer() {
  const { t } = useLanguage();
  // Год берётся из даты на устройстве посетителя — копирайт обновляется автоматически
  const year = useSyncExternalStore(noopSubscribe, () => new Date().getFullYear(), () => BUILD_YEAR);
  const { open, close } = kindergarten.hours;

  return (
    <footer className="relative isolate mt-[clamp(28px,5vw,70px)] bg-ink pb-24 pt-10 text-white sm:pb-10">
      <Wave fill="#29334D" placement="top" variant={2} />
      <ToyCube color="sky" letter="Т" className="absolute right-[4%] top-6 -z-10 hidden w-14 rotate-6 opacity-90 md:block" />
      <Star color="sun" className="absolute left-[46%] top-4 -z-10 hidden w-8 md:block" />

      <div className="container-page grid gap-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1fr]">
        <div>
          <a href="#home" aria-label={t.common.logoHome} className="inline-block rounded-2xl bg-cream px-3 py-2">
            <Logo />
          </a>
          <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-white/85">{t.footer.description}</p>
          <div className="mt-4 flex gap-2">
            <a
              href={kindergarten.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.contacts.instagramOpen} ${t.common.newTab}`}
              className="grid h-11 w-11 place-items-center rounded-xl border-2 border-white/80 bg-white/10 transition-transform hover:-rotate-6 active:scale-90"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={kindergarten.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.contacts.tiktokOpen} ${t.common.newTab}`}
              className="grid h-11 w-11 place-items-center rounded-xl border-2 border-white/80 bg-white/10 transition-transform hover:-rotate-6 active:scale-90"
            >
              <TikTokIcon className="h-5 w-5" />
            </a>
            <a
              href={whatsappLink(0, t.whatsapp.message)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={fill(t.whatsapp.writeTo, { phone: kindergarten.phones[0].display })}
              className="grid h-11 w-11 place-items-center rounded-xl border-2 border-white/80 bg-wa text-ink transition-transform hover:rotate-6 active:scale-90"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-label={t.footer.sections}>
          <h2 className="font-display text-lg font-bold text-sun">{t.footer.sections}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 md:grid-cols-1">
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="text-[0.95rem] text-white/85 underline-offset-4 hover:text-white hover:underline">
                  {t.navFull[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg font-bold text-sky">{t.footer.contacts}</h2>
          <ul className="mt-3 grid gap-2 text-[0.95rem] text-white/85">
            {kindergarten.phones.map((p, i) => (
              <li key={p.tel} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a href={`tel:${p.tel}`} className="font-bold text-white hover:underline" aria-label={fill(t.contacts.callTo, { phone: p.display })}>
                  {p.display}
                </a>
                <a
                  href={whatsappLink(i, t.whatsapp.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={fill(t.whatsapp.writeTo, { phone: p.display })}
                  className="inline-flex items-center gap-1 text-mint hover:underline"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
              </li>
            ))}
            <li>
              <a href={kindergarten.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white hover:underline">
                <InstagramIcon className="h-4 w-4" />
                {kindergarten.instagram.handle}
              </a>
            </li>
            <li>
              <a href={kindergarten.tiktok.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white hover:underline">
                <TikTokIcon className="h-4 w-4" />
                {kindergarten.tiktok.handle}
              </a>
            </li>
            <li className="flex gap-2">
              <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.contacts.address}</span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-mint">{t.footer.hours}</h2>
          <p className="mt-3 flex gap-2 text-[0.95rem] text-white/85">
            <Clock className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {fill(t.contacts.hoursWeek, { open, close })}
              <br />
              {t.contacts.hoursWeekend}
            </span>
          </p>
          <a
            href="#home"
            className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-4 py-2 text-sm font-bold transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            {t.footer.toTop}
          </a>
        </div>
      </div>

      <div className="container-page mt-8 border-t border-white/15 pt-5 text-sm text-white/70">
        <p>{fill(t.footer.copyright, { year })}</p>
      </div>
    </footer>
  );
}
