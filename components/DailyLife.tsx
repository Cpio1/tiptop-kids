"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { Clock, Info } from "lucide-react";
import { kindergarten } from "@/config/kindergarten";
import { fill } from "@/lib/format";
import { useLanguage } from "./providers/LanguageProvider";
import { SectionHeading } from "./SectionHeading";
import { Cloud, Deco, PALETTE, Sparkle, Star, Wave, type PaletteColor } from "./DecorativeShapes";

const STOPS: { icon: string; color: PaletteColor }[] = [
  { icon: "sunrise", color: "sun" },
  { icon: "bowl_with_spoon", color: "tangerine" },
  { icon: "puzzle_piece", color: "mint" },
  { icon: "crescent_moon", color: "lilac" },
  { icon: "backpack", color: "bubble" },
];

/** Вертикальные смещения остановок на десктопе — дорожка идёт «волной» */
const OFFSETS = ["lg:translate-y-6", "lg:-translate-y-6", "lg:translate-y-6", "lg:-translate-y-6", "lg:translate-y-6"];

export function DailyLife() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const steps = t.dailyLife.steps;
  const hours = fill(t.dailyLife.hours, { open: kindergarten.hours.open, close: kindergarten.hours.close });

  return (
    <section
      id="daily-life"
      aria-labelledby="daily-life-title"
      className="section-screen bg-gradient-to-b from-sky-soft via-[#E9F7F6] to-mint-soft"
    >
      <Wave fill="#DCF2FD" placement="top" variant={1} />
      <Cloud className="absolute left-[4%] top-[8%] -z-10 hidden w-32 deco-float md:block" />
      <Cloud className="absolute right-[8%] top-[20%] -z-10 hidden w-24 md:block deco-float-alt" fill="#FFF9EE" />
      <Deco name="kite" size={96} rotate={14} float="slow" className="absolute right-[3%] top-[4%] -z-10 hidden w-16 lg:block" />
      <Deco name="butterfly" size={96} float="alt" className="absolute bottom-[8%] left-[4%] -z-10 hidden w-12 md:block" />

      <div className="container-page">
        <div className="flex flex-col items-center gap-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <SectionHeading id="daily-life-title" eyebrow={t.dailyLife.eyebrow} title={t.dailyLife.title} color="mint">
            <p className="mt-2 text-ink-soft">{t.dailyLife.subtitle}</p>
          </SectionHeading>
          <p className="card-toy inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 font-display font-bold" data-reveal>
            <Clock className="h-5 w-5 text-sky-deep" aria-hidden="true" strokeWidth={2.6} />
            {hours}
          </p>
        </div>

        {/* Дорожка */}
        <div className="relative mt-10 lg:mt-[clamp(2.5rem,8svh,4.5rem)] short:mt-8">
          {/* Волнистая пунктирная линия (десктоп) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-[10%] top-0 hidden h-[120px] w-[80%] lg:block"
            fill="none"
          >
            <path
              d="M0 70 C 125 70, 125 22, 250 22 S 375 70, 500 70 S 625 22, 750 22 S 875 70, 1000 70"
              stroke="#29334D"
              strokeWidth="4"
              strokeDasharray="2 14"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {/* Вертикальная линия (мобильная версия) */}
          <span aria-hidden="true" className="absolute bottom-6 left-[1.9rem] top-6 w-0 border-l-[3px] border-dashed border-ink/40 lg:hidden" />

          <ol className="relative grid gap-3 lg:grid-cols-5 lg:gap-4">
            {steps.map((step, i) => {
              const stop = STOPS[i];
              const selected = active === i;
              return (
                <li key={i} className={`transition-transform duration-500 ${OFFSETS[i]}`} data-reveal style={{ "--d": i } as React.CSSProperties}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-pressed={selected}
                    className="group flex w-full items-center gap-4 rounded-[1.5rem] p-1 text-left lg:flex-col lg:gap-3 lg:text-center"
                  >
                    <m.span
                      animate={{ scale: selected ? 1.08 : 1, rotate: selected ? -4 : 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      className="relative grid h-[3.8rem] w-[3.8rem] shrink-0 place-items-center rounded-full border-[3px] border-ink shadow-[0_4px_0_0_var(--color-ink)] lg:h-[clamp(5rem,13svh,6.5rem)] lg:w-[clamp(5rem,13svh,6.5rem)]"
                      style={{ background: PALETTE[stop.color].left }}
                    >
                      <Deco name={stop.icon} size={96} className="w-[64%] transition-transform duration-300 group-hover:scale-110" />
                      <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full border-2 border-ink bg-white font-display text-sm font-extrabold">
                        {i + 1}
                      </span>
                      {selected && (
                        <Sparkle color="#FFD65A" className="absolute -left-3 -top-2 hidden w-6 lg:block" />
                      )}
                    </m.span>
                    <span
                      className={`flex-1 rounded-[1.25rem] border-2 px-4 py-3 transition-[background-color,border-color,box-shadow] duration-300 lg:w-full ${
                        selected ? "border-ink bg-white shadow-[0_4px_0_0_var(--color-ink)]" : "border-transparent bg-white/55"
                      }`}
                    >
                      <span className="sr-only">{fill(t.dailyLife.stepLabel, { n: i + 1 })}: </span>
                      <span className="block font-display text-lg font-bold leading-tight">{step.title}</span>
                      <span className="mt-1 block text-[0.95rem] leading-snug text-ink-soft">{step.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border-2 border-dashed border-ink/35 bg-white/60 p-3 text-sm font-semibold text-ink-soft lg:mt-[clamp(2rem,6svh,3.5rem)] short:mt-6" data-reveal>
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-deep" aria-hidden="true" />
          {t.dailyLife.note}
        </p>
      </div>
      <Star color="sun" className="absolute bottom-[12%] right-[6%] -z-10 hidden w-10 md:block" />
    </section>
  );
}
