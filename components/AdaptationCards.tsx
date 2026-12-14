"use client";

import { useId, useState, type CSSProperties } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, Clock, Info } from "lucide-react";
import { useLanguage } from "./providers/LanguageProvider";
import { Deco } from "./DecorativeShapes";

type Level = "easy" | "medium" | "gentle";

const LEVELS: { id: Level; icon: string; active: string; idle: string; chip: string; rotate: string }[] = [
  { id: "easy", icon: "seedling", active: "bg-mint", idle: "bg-mint-soft", chip: "text-mint-deep", rotate: "lg:-rotate-1" },
  { id: "medium", icon: "sun_with_face", active: "bg-sun", idle: "bg-sun-soft", chip: "text-sun-deep", rotate: "lg:rotate-1" },
  { id: "gentle", icon: "teddy_bear", active: "bg-lilac", idle: "bg-lilac-soft", chip: "text-lilac-deep", rotate: "lg:-rotate-1" },
];

/** Три карточки периодов адаптации и информационный блок с описанием выбранного периода */
export function AdaptationCards() {
  const { t } = useLanguage();
  const a = t.parents.adaptation;
  const [level, setLevel] = useState<Level>("easy");
  const infoId = useId();
  const current = a.levels[level];
  const style = LEVELS.find((l) => l.id === level)!;

  return (
    <div>
      <ul aria-label={a.cardsLabel} className="grid gap-2.5 sm:grid-cols-3 sm:gap-3 lg:gap-4 short:gap-3">
        {LEVELS.map(({ id, icon, active, idle, chip, rotate }, i) => {
          const selected = id === level;
          const item = a.levels[id];
          return (
            <li key={id}>
              <m.button
                type="button"
                onClick={() => setLevel(id)}
                aria-pressed={selected}
                aria-controls={infoId}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18 }}
                className={`card-toy relative flex h-full w-full items-center gap-3 rounded-[1.25rem] p-3 text-left transition-[background-color,box-shadow,transform] duration-200 sm:items-stretch lg:px-4 lg:py-3 short:p-3 ${
                  selected ? `${active} shadow-[0_6px_0_0_var(--color-ink)] ${rotate}` : `${idle} hover:bg-white`
                }`}
                style={{ "--d": i } as CSSProperties}
              >
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-white sm:absolute sm:bottom-2.5 sm:right-2.5 sm:h-9 sm:w-9 sm:rounded-xl"
                >
                  <Deco name={icon} size={64} className="h-7 w-7 sm:h-6 sm:w-6" />
                </span>
                <span className="min-w-0 flex-1 sm:flex sm:h-full sm:flex-col">
                  <span className="block font-display text-[1rem] font-extrabold leading-tight lg:text-[1.05rem] short:text-[0.98rem]">
                    {item.title}
                  </span>
                  <span className={`mt-1 flex items-start gap-1 text-[0.8rem] font-extrabold leading-tight sm:mt-auto sm:min-h-9 sm:items-end sm:pr-10 sm:pt-1.5 ${chip}`}>
                    <Clock className="mb-px h-3.5 w-3.5 shrink-0" aria-hidden="true" strokeWidth={2.6} />
                    {item.period}
                  </span>
                </span>
                {/* Отметка выбранной карточки */}
                <span
                  aria-hidden="true"
                  className={`absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full border-2 border-ink bg-white transition-[transform,opacity] duration-200 ease-[var(--ease-bounce)] ${
                    selected ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                >
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
              </m.button>
            </li>
          );
        })}
      </ul>

      {/* Описание выбранного периода */}
      <div
        id={infoId}
        aria-live="polite"
        className="relative mt-3 overflow-hidden rounded-[1.25rem] border-2 border-ink bg-white p-3 sm:px-4 lg:mt-3 short:py-2.5"
      >
        <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-2 transition-colors duration-200 ${style.active}`} />
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={level}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="pl-2"
          >
            <p className="text-[0.93rem] leading-snug lg:text-[0.98rem] short:text-[0.9rem]">
              <strong className="font-display font-extrabold">{current.title}.</strong> {current.text}
            </p>
          </m.div>
        </AnimatePresence>
        <p className="mt-1 flex items-start gap-1.5 pl-2 text-[0.78rem] font-semibold leading-snug text-ink-soft">
          <Info className="mt-px h-4 w-4 shrink-0 text-sky-deep" aria-hidden="true" strokeWidth={2.5} />
          {a.note}
        </p>
      </div>
    </div>
  );
}
