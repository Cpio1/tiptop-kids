"use client";

import { m } from "framer-motion";
import { Blocks, Languages, MessageCircle, PersonStanding, Users, Utensils } from "lucide-react";
import { kindergarten } from "@/config/kindergarten";
import { asset } from "@/lib/assets";
import { fill, plural } from "@/lib/format";
import { useLanguage } from "./providers/LanguageProvider";
import { SectionHeading } from "./SectionHeading";
import { Arch, Cloud, Deco, Ring, Sparkle, Squiggle, Star, Wave } from "./DecorativeShapes";

export function About() {
  const { t, locale } = useLanguage();
  const s = kindergarten.stats;
  const c = t.about.cards;

  const cards = [
    { icon: Languages, text: c.languages, bg: "bg-sun" },
    { icon: Blocks, text: `${s.groups} ${plural(s.groups, c.groups, locale)}`, bg: "bg-tangerine" },
    { icon: Users, text: `${s.children} ${plural(s.children, c.children, locale)}`, bg: "bg-lilac" },
    { icon: Utensils, text: fill(c.food, { n: s.mealsPerDay }), bg: "bg-mint" },
    { icon: MessageCircle, text: c.speech, bg: "bg-bubble" },
    { icon: PersonStanding, text: c.gymnastics, bg: "bg-white" },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="section-screen bg-sky-soft">
      <Wave fill="#DCF2FD" placement="top" variant={1} />

      {/* Декор */}
      <Cloud className="absolute right-[6%] top-[6%] -z-10 hidden w-28 opacity-90 md:block deco-float" />
      <Cloud className="absolute left-[38%] bottom-[5%] -z-10 hidden w-20 lg:block deco-float-alt" fill="#FFF9EE" />
      <Deco name="kite" size={96} rotate={-12} float="slow" className="absolute right-[3%] bottom-[8%] -z-10 hidden w-20 lg:block" />
      <Ring color="sun" className="absolute left-[2%] top-[10%] -z-10 w-12 opacity-80" />
      <Squiggle color="#FF9B64" className="absolute right-[30%] top-[8%] -z-10 hidden w-24 lg:block" />

      <div className="container-page grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        {/* Фото (или место под фото) */}
        <div className="relative mx-auto w-full max-w-[min(78vw,340px)] sm:max-w-[400px] lg:max-w-[min(100%,calc((100svh-var(--header-h))*0.62))]" data-reveal="left">
          <Arch color="lilac" className="absolute -left-[10%] -top-[8%] w-[36%] -rotate-12" />
          <Star color="sun" className="absolute -right-[6%] -top-[6%] z-20 w-[16%] animate-[var(--animate-sway)]" />
          <m.figure
            whileHover={{ rotate: 0, scale: 1.02 }}
            className="relative z-10 rotate-[-3deg] rounded-[2rem] border-[3px] border-ink bg-white p-3 pb-4 shadow-[0_8px_0_0_var(--color-ink)]"
          >
            {/* «Скотч» */}
            <span aria-hidden="true" className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 rotate-[4deg] rounded-md bg-sun/80 ring-2 ring-ink/20" />
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-bubble-soft via-cream to-sky-soft">
              {kindergarten.photos.about ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(kindergarten.photos.about)} alt={t.about.title} loading="lazy" className="h-full w-full object-cover" />
              ) : (
                <div className="absolute inset-0 grid place-items-center p-4 text-center">
                  <div className="bg-dots absolute inset-0" aria-hidden="true" />
                  <Deco name="house" size={192} className="relative w-[46%] drop-shadow-[0_8px_8px_rgba(41,51,77,0.2)]" />
                  <Deco name="seedling" size={96} className="absolute bottom-[8%] left-[10%] w-[14%]" />
                  <Deco name="butterfly" size={96} float="alt" className="absolute right-[10%] top-[10%] w-[15%]" />
                </div>
              )}
            </div>
            {!kindergarten.photos.about && (
              <figcaption className="mt-3 px-2 text-center text-sm font-bold text-ink-soft">{t.about.photoPlaceholder}</figcaption>
            )}
          </m.figure>
          <Deco name="crayon" size={96} rotate={-35} className="absolute -bottom-[6%] -right-[8%] z-20 w-[22%]" />
          <Sparkle color="#B7A0F8" className="absolute -bottom-[4%] left-[4%] z-20 w-[9%]" />
        </div>

        {/* Текст и карточки */}
        <div className="order-first lg:order-none">
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} color="sky" />
          <p className="mt-4 max-w-2xl text-[clamp(1rem,min(1.25vw,2.3svh),1.15rem)] text-ink-soft short:mt-3" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            {t.about.text}
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 short:mt-4">
            {cards.map(({ icon: Icon, text, bg }, i) => (
              <li key={i} data-reveal="pop" style={{ "--d": i } as React.CSSProperties}>
                <m.div
                  whileHover={{ y: -5, rotate: i % 2 ? 1.5 : -1.5 }}
                  whileTap={{ scale: 0.97 }}
                  className={`card-toy flex h-full flex-col gap-2 rounded-[1.25rem] p-3 sm:p-4 ${bg} short:py-3`}
                >
                  <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-white">
                    <Icon className="h-5 w-5" strokeWidth={2.4} />
                  </span>
                  <span className="text-[0.95rem] font-extrabold leading-snug sm:text-base">{text}</span>
                </m.div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
