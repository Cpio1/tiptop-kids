"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, m } from "framer-motion";
import { MessageCircle, Music, Palette, PersonStanding, Puzzle } from "lucide-react";
import { enabledActivities, type ActivityId } from "@/config/kindergarten";
import { activityPhotos, type SitePhoto } from "@/config/photos";
import { useLanguage } from "./providers/LanguageProvider";
import { Photo } from "./Photo";
import { SectionHeading } from "./SectionHeading";
import { Deco, PALETTE, Ring, Sparkle, Squiggle, Star, ToyCube, Wave } from "./DecorativeShapes";

const ICONS: Record<ActivityId, typeof MessageCircle> = {
  speech: MessageCircle,
  gymnastics: PersonStanding,
  creativity: Palette,
  music: Music,
  logic: Puzzle,
};

/** Позиции иллюстраций вокруг центра «сцены» */
const ORBIT = [
  "left-1/2 top-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2",
  "left-[4%] top-[6%] w-[26%]",
  "right-[2%] top-[14%] w-[24%]",
  "bottom-[4%] left-[18%] w-[24%]",
];

export function Activities() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<ActivityId>(enabledActivities[0]?.id ?? "speech");
  const baseId = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = enabledActivities.find((a) => a.id === activeId) ?? enabledActivities[0];
  if (!active) return null;
  const item = t.activities.items[active.id];
  const colors = PALETTE[active.color];
  // Фото есть не у всех направлений: без них показываются иллюстрации
  const photos = (activityPhotos as Partial<Record<ActivityId, SitePhoto[]>>)[active.id];
  const photoText = (t.photos.activities as Partial<Record<ActivityId, { alts: string[]; caption: string }>>)[active.id];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = (index + dir + enabledActivities.length) % enabledActivities.length;
    setActiveId(enabledActivities[next].id);
    refs.current[next]?.focus();
  };

  return (
    <section id="activities" aria-labelledby="activities-title" className="section-screen bg-sun-soft">
      <Wave fill="#FFF1C4" placement="top" variant={3} />
      <div aria-hidden="true" className="bg-grid-paper absolute inset-0 -z-20 opacity-60" />
      <Deco name="pencil" size={96} rotate={40} float="alt" className="absolute left-[2%] bottom-[8%] -z-10 hidden w-16 md:block" />
      <Ring color="bubble" className="absolute right-[4%] top-[10%] -z-10 w-12" />
      <Squiggle color="#83DFB5" className="absolute left-[40%] top-[6%] -z-10 hidden w-28 lg:block" />

      <div className="container-page grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div>
          <SectionHeading id="activities-title" eyebrow={t.activities.eyebrow} title={t.activities.title} color="tangerine" />
          <p className="mt-4 font-bold text-ink-soft short:mt-3" data-reveal>
            {t.activities.hint}
          </p>

          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={t.activities.hint}
            className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-1"
          >
            {enabledActivities.map((a, i) => {
              const Icon = ICONS[a.id];
              const selected = a.id === active.id;
              return (
                <m.button
                  key={a.id}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${a.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(a.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  whileHover={{ x: selected ? 0 : 4 }}
                  whileTap={{ scale: 0.97 }}
                  className="card-toy group flex min-h-16 items-center gap-3 rounded-[1.4rem] p-3 text-left transition-colors duration-200 lg:p-4"
                  style={{ background: selected ? PALETTE[a.color].left : "#fff" }}
                >
                  <span
                    aria-hidden="true"
                    className="hidden h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink transition-transform duration-300 group-hover:-rotate-6 sm:grid lg:h-12 lg:w-12"
                    style={{ background: selected ? "#fff" : PALETTE[a.color].soft }}
                  >
                    <Icon className="h-6 w-6" strokeWidth={2.4} />
                  </span>
                  <span className="font-display text-[0.98rem] font-bold leading-tight sm:text-lg">
                    {t.activities.items[a.id].title}
                  </span>
                </m.button>
              );
            })}
          </div>
        </div>

        {/* Сцена выбранного направления */}
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.id}`}
          className="relative"
          data-reveal="right"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.article
              key={active.id}
              initial={{ opacity: 0, y: 24, rotate: 1.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -18, rotate: -1.5 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="card-toy relative grid min-h-[30rem] overflow-hidden rounded-[2.25rem] sm:min-h-0 sm:grid-cols-[1fr_1fr] lg:min-h-[clamp(22rem,56svh,28rem)]"
              style={{ background: colors.left }}
            >
              <div aria-hidden="true" className="bg-dots absolute inset-0 opacity-50" />
              <div className="relative z-10 flex flex-col justify-center p-6 sm:p-8">
                <h3 className="text-[clamp(1.5rem,min(2.6vw,4.4svh),2.2rem)] font-extrabold">{item.title}</h3>
                <p className="mt-3 text-[1.02rem] font-semibold leading-relaxed">{item.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag, i) => (
                    <m.li
                      key={tag}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.12 + i * 0.05, type: "spring", stiffness: 420, damping: 20 }}
                      className="rounded-full border-2 border-ink bg-white px-3 py-1 text-sm font-extrabold"
                    >
                      {tag}
                    </m.li>
                  ))}
                </ul>
              </div>

              {photos && photoText ? (
              <figure className="relative z-10 flex flex-col justify-center gap-3 px-6 pb-6 sm:py-6 sm:pl-0 sm:pr-7">
                {photos.map((photo, i) => (
                  <m.div
                    key={photo.src}
                    initial={{ opacity: 0, scale: 0.9, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.07, type: "spring", stiffness: 260, damping: 22 }}
                    whileHover={{ scale: 1.03, rotate: i % 2 ? 1 : -1 }}
                    className="relative mx-auto w-fit overflow-hidden rounded-[1.25rem] border-[3px] border-ink bg-white"
                  >
                    <Photo
                      photo={photo}
                      alt={photoText.alts[i] ?? ""}
                      className={`h-auto w-auto max-w-full ${photos.length > 1 ? "lg:max-h-[24svh]" : "lg:max-h-[46svh]"}`}
                    />
                  </m.div>
                ))}
                <figcaption className="px-9 text-center font-display text-[0.95rem] font-bold leading-tight">{photoText.caption}</figcaption>
                <Deco name={active.illustrations[0]} size={96} float="slow" className="absolute bottom-2 right-2 w-12" />
                <Star color="sun" className="absolute right-2 top-2 w-9 rotate-12" />
              </figure>
              ) : (
              <div className="relative min-h-56 sm:min-h-0" aria-hidden="true">
                <div className="absolute inset-[8%] rounded-full border-[3px] border-dashed border-ink/25" />
                <div className="absolute inset-[22%] rounded-full bg-white/70" />
                {active.illustrations.map((name, i) => (
                  <m.span
                    key={name}
                    className={`absolute ${ORBIT[i]}`}
                    initial={{ opacity: 0, scale: 0.4, y: 30, rotate: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                    transition={{ delay: 0.05 + i * 0.07, type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <m.span className="block" whileHover={{ scale: 1.15, rotate: i % 2 ? 10 : -10 }}>
                      <Deco name={name} size={i === 0 ? 192 : 96} className={`w-full ${i > 0 ? "deco-float" : ""}`} delay={i * 0.8} />
                    </m.span>
                  </m.span>
                ))}
                {active.id === "speech" && (
                  <ToyCube color="sun" letter="Ә" letter2="Ң" className="absolute bottom-[8%] right-[10%] w-[18%] rotate-6" />
                )}
                <Star color="sun" className="absolute right-[30%] top-[4%] w-[9%]" />
                <Sparkle color="#fff" className="absolute bottom-[24%] right-[4%] w-[8%]" />
              </div>
              )}
            </m.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
