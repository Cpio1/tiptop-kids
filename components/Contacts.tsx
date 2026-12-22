"use client";

import { m } from "framer-motion";
import { Building2, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { kindergarten, twoGisLink, whatsappLink } from "@/config/kindergarten";
import { fill } from "@/lib/format";
import { useLanguage } from "./providers/LanguageProvider";
import { SectionHeading } from "./SectionHeading";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./BrandIcons";
import { Cloud, Deco, RainbowArc, Sparkle, Star, ToyCube, Wave } from "./DecorativeShapes";

function InfoRow({
  icon: Icon,
  label,
  color,
  children,
}: {
  icon: typeof Phone;
  label: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <span aria-hidden="true" className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink ${color}`}>
        <Icon className="h-5 w-5" strokeWidth={2.4} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-extrabold uppercase tracking-wide text-ink-soft">{label}</p>
        <div className="mt-0.5">{children}</div>
      </div>
    </div>
  );
}

export function Contacts() {
  const { t } = useLanguage();
  const c = t.contacts;
  const { open, close } = kindergarten.hours;

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="section-screen compact-screen bg-cream">
      <Wave fill="#FFF9EE" placement="top" variant={1} />
      <div aria-hidden="true" className="bg-dots absolute inset-0 -z-20 opacity-60" />
      <div aria-hidden="true" className="absolute -left-32 top-24 -z-10 h-72 w-72 rounded-full bg-sky-soft" />
      <div aria-hidden="true" className="absolute -right-24 bottom-32 -z-10 h-80 w-80 rounded-[40%_60%_55%_45%] bg-sun-soft" />

      <div className="container-page">
        <SectionHeading id="contacts-title" eyebrow={c.eyebrow} title={c.title} color="sky" className="text-center lg:text-left" />

        <div className="mt-7 grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6 short:mt-5">
          {/* Контактные данные */}
          <div className="card-toy relative grid gap-4 rounded-[2rem] bg-white p-5 sm:grid-cols-2 sm:gap-5 sm:p-6" data-reveal="left">
            <Star color="sun" className="absolute -right-3 -top-4 w-11 rotate-12" />
            <div className="sm:col-span-2">
              <InfoRow icon={Building2} label={c.nameLabel} color="bg-sun">
                <p className="font-display text-lg font-bold leading-snug">{c.name}</p>
              </InfoRow>
            </div>
            <div className="sm:col-span-2">
              <InfoRow icon={MapPin} label={c.addressLabel} color="bg-bubble">
                <address className="not-italic font-semibold leading-snug">{c.address}</address>
              </InfoRow>
            </div>

            <div className="sm:col-span-2">
              <InfoRow icon={Phone} label={c.phonesLabel} color="bg-mint">
                <ul className="mt-1 grid gap-2">
                  {kindergarten.phones.map((p, i) => (
                    <li key={p.tel} className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <span className="w-full whitespace-nowrap font-display text-lg font-bold min-[420px]:w-auto">{p.display}</span>
                      <span className="grid flex-1 grid-cols-2 gap-2 min-[420px]:flex min-[420px]:flex-none">
                      <a
                        href={`tel:${p.tel}`}
                        aria-label={fill(c.callTo, { phone: p.display })}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 border-ink bg-sky-soft px-2.5 text-[0.82rem] font-bold transition-transform active:scale-95 sm:text-sm"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        {c.call}
                      </a>
                      <a
                        href={whatsappLink(i, t.whatsapp.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={fill(t.whatsapp.writeTo, { phone: p.display })}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 border-ink bg-wa px-2.5 text-[0.82rem] font-bold text-ink transition-transform active:scale-95 sm:text-sm"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        {c.whatsapp}
                      </a>
                      </span>
                    </li>
                  ))}
                </ul>
              </InfoRow>
            </div>

            <div className="sm:col-span-2">
              <InfoRow icon={Clock} label={c.hoursLabel} color="bg-sky">
                <p className="font-bold leading-snug">{fill(c.hoursWeek, { open, close })}</p>
                <p className="text-[0.95rem] leading-snug text-ink-soft">{c.hoursWeekend}</p>
              </InfoRow>
            </div>

            <div className="flex gap-3">
              <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-lilac">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold uppercase tracking-wide text-ink-soft">{c.instagramLabel}</p>
                <a
                  href={kindergarten.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block break-all font-bold underline decoration-bubble decoration-[3px] underline-offset-4 hover:decoration-lilac"
                  aria-label={`${c.instagramOpen}: ${kindergarten.instagram.handle} ${t.common.newTab}`}
                >
                  {kindergarten.instagram.handle}
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-white">
                <TikTokIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold uppercase tracking-wide text-ink-soft">{c.tiktokLabel}</p>
                <a
                  href={kindergarten.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block break-all font-bold underline decoration-bubble decoration-[3px] underline-offset-4 hover:decoration-lilac"
                  aria-label={`${c.tiktokOpen}: ${kindergarten.tiktok.handle} ${t.common.newTab}`}
                >
                  {kindergarten.tiktok.handle}
                </a>
              </div>
            </div>
          </div>

          {/* Карта и призыв к действию */}
          <div className="flex flex-col gap-8 lg:gap-5">
            <div className="card-toy relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[2rem] bg-white" data-reveal="right">
              <div className="relative h-56 sm:h-72 lg:h-auto lg:flex-1 lg:min-h-[10rem]">
                {kindergarten.map.embedUrl ? (
                  <iframe
                    src={kindergarten.map.embedUrl}
                    title={c.mapFrameTitle}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full border-0"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <MapIllustration label={c.mapTitle} />
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink bg-sky-soft p-4">
                <p className="flex items-center gap-2 font-display font-bold">
                  <MapPin className="h-5 w-5 text-bubble-deep" aria-hidden="true" />
                  {c.mapTitle}
                </p>
                <a href={twoGisLink()} target="_blank" rel="noopener noreferrer" className="btn-toy min-h-10 bg-mint px-4 py-2 text-[0.95rem] text-ink">
                  {c.mapOpen}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> {t.common.newTab}</span>
                </a>
              </div>
            </div>

            <div
              className="card-toy relative overflow-hidden rounded-[2rem] bg-tangerine px-5 py-7 text-center sm:px-10 lg:px-6 lg:py-4"
              data-reveal
            >
              <RainbowArc className="absolute -bottom-6 -left-8 w-40 opacity-50" />
              <Deco name="balloon" size={96} float="slow" className="absolute -top-2 right-3 w-10 sm:w-12 lg:top-auto lg:bottom-2" />
              <Sparkle color="#FFF9EE" className="absolute left-6 top-4 w-6 lg:left-2 lg:top-2" />
              <div className="relative">
                <p className="font-display text-[clamp(1.3rem,2.4vw,2rem)] lg:text-[clamp(1.2rem,min(1.7vw,3svh),1.6rem)] font-extrabold leading-tight">{c.ctaTitle}</p>
                <p className="mt-2 font-semibold lg:mt-1">{c.ctaText}</p>
              </div>
              <m.a
                href={whatsappLink(0, t.whatsapp.message)}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ rotate: -2 }}
                className="btn-toy relative mt-5 shrink-0 bg-sun text-ink lg:mt-3"
              >
                <WhatsAppIcon className="h-5 w-5 text-wa-deep" />
                {c.ctaButton}
              </m.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Стилизованная схема-заглушка вместо карты (не является реальной картой местности) */
function MapIllustration({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F4F1E4]" role="img" aria-label={label}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M-10 200 C 80 170, 140 230, 230 190 S 360 150, 420 175" stroke="#A9DDF7" strokeWidth="22" fill="none" strokeLinecap="round" />
        <g stroke="#fff" strokeWidth="14" strokeLinecap="round">
          <path d="M-10 90 H 420" />
          <path d="M120 -10 V 270" />
          <path d="M290 -10 V 270" />
          <path d="M-10 30 L 200 140" />
        </g>
        <g fill="#C9F0DC" stroke="#29334D" strokeWidth="2.5">
          <rect x="20" y="110" width="80" height="50" rx="14" />
          <rect x="310" y="20" width="70" height="55" rx="14" />
          <rect x="150" y="20" width="110" height="52" rx="14" fill="#FFE7D9" />
          <rect x="310" y="105" width="75" height="50" rx="14" fill="#EFE9FF" />
          <rect x="140" y="108" width="130" height="48" rx="14" fill="#FFF1C4" />
        </g>
      </svg>
      <Cloud className="absolute left-4 top-3 w-16 opacity-90" />
      <ToyCube color="lilac" className="absolute bottom-5 right-6 w-10" />
      <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-full">
        <m.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          <Deco name="round_pushpin" size={96} className="w-16" />
        </m.div>
        <span className="mx-auto mt-1 block h-2 w-8 rounded-full bg-ink/20" />
      </div>
    </div>
  );
}
