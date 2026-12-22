"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CalendarDays, Smile, Users, Utensils } from "lucide-react";
import { kindergarten } from "@/config/kindergarten";
import { sitePhotos } from "@/config/photos";
import { fill, plural } from "@/lib/format";
import { useLanguage } from "./providers/LanguageProvider";
import { Photo } from "./Photo";
import { SectionHeading } from "./SectionHeading";
import { Cloud, Deco, Dot, Sparkle, Star, ToyCube, Triangle, Wave } from "./DecorativeShapes";

type Tab = "groups" | "food";

export function GroupsFood() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<Tab>("groups");
  const baseId = useId();
  const tabs: { id: Tab; label: string; icon: typeof Users }[] = [
    { id: "groups", label: t.groupsFood.tabGroups, icon: Users },
    { id: "food", label: t.groupsFood.tabFood, icon: Utensils },
  ];
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setTab(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <section id="groups-food" aria-labelledby="groups-food-title" className="section-screen bg-lilac-soft">
      <Wave fill="#EFE9FF" placement="top" variant={2} />
      <div aria-hidden="true" className="bg-dots absolute inset-0 -z-20 opacity-60" />
      <Star color="sun" className="absolute left-[3%] top-[12%] -z-10 hidden w-10 rotate-12 md:block" />
      <Triangle color="sky" className="absolute right-[5%] top-[14%] -z-10 hidden w-9 -rotate-12 md:block" />
      <Dot color="bubble" className="absolute bottom-[8%] left-[8%] -z-10 w-6" />
      <Deco name="rocket" size={96} rotate={30} float="slow" className="absolute bottom-[6%] right-[3%] -z-10 hidden w-16 xl:block" />

      <div className="container-page">
        <div className="flex flex-col items-center gap-5 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <SectionHeading id="groups-food-title" eyebrow={t.groupsFood.eyebrow} title={t.groupsFood.title} color="lilac">
            <p className="mt-2 text-ink-soft">
              {fill(t.groupsFood.subtitle, { groups: kindergarten.stats.groups, children: kindergarten.stats.children })}
            </p>
          </SectionHeading>

          {/* Переключатель вкладок */}
          <div
            role="tablist"
            aria-label={t.groupsFood.tabsLabel}
            className="relative grid shrink-0 grid-cols-2 rounded-full border-2 border-ink bg-white p-1 shadow-[0_4px_0_0_var(--color-ink)]"
            data-reveal
          >
            <span
              aria-hidden="true"
              className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full border-2 border-ink transition-[transform,background-color] duration-300 ease-[var(--ease-bounce)] ${
                tab === "groups" ? "translate-x-0 bg-sun" : "translate-x-full bg-mint"
              }`}
            />
            {tabs.map(({ id, label, icon: Icon }, i) => (
              <button
                key={id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${id}`}
                aria-selected={tab === id}
                aria-controls={`${baseId}-panel`}
                tabIndex={tab === id ? 0 : -1}
                onClick={() => setTab(id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="relative flex min-h-11 items-center justify-center gap-2 rounded-full px-4 font-display font-bold whitespace-nowrap transition-transform duration-150 active:scale-95 sm:px-6"
              >
                <Icon className="h-5 w-5" aria-hidden="true" strokeWidth={2.4} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Панель — фиксированная минимальная высота, чтобы секция не «прыгала» */}
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${tab}`}
          className="relative mt-8 min-h-[34rem] sm:min-h-[26rem] lg:min-h-[clamp(22rem,52svh,27rem)] short:mt-5"
        >
          <AnimatePresence mode="wait" initial={false}>
            {tab === "groups" ? (
              <m.div
                key="groups"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.25 }}
              >
                <GroupsPanel />
              </m.div>
            ) : (
              <m.div
                key="food"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
              >
                <FoodPanel />
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

const GROUP_STYLES = {
  cubes: { bg: "bg-sun", soft: "bg-sun-soft" },
  clouds: { bg: "bg-sky", soft: "bg-sky-soft" },
  puzzles: { bg: "bg-mint", soft: "bg-mint-soft" },
  stars: { bg: "bg-lilac", soft: "bg-lilac-soft" },
} as const;

function GroupDecor({ theme }: { theme: keyof typeof GROUP_STYLES }) {
  switch (theme) {
    case "cubes":
      return (
        <>
          <ToyCube color="tangerine" letter="А" className="absolute -right-4 -top-6 w-12 rotate-6 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
          <ToyCube color="sky" letter="Б" className="absolute right-6 -top-5 w-8 -rotate-6 transition-transform duration-300 group-hover:rotate-6" />
        </>
      );
    case "clouds":
      return (
        <>
          <Cloud className="absolute -right-5 -top-6 w-16 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          <Cloud className="absolute right-8 -top-3 w-9 transition-transform duration-500 group-hover:-translate-x-1" fill="#FFF9EE" />
        </>
      );
    case "puzzles":
      return (
        <>
          <Deco name="puzzle_piece" size={96} rotate={12} className="absolute -right-4 -top-6 w-14 transition-transform duration-300 group-hover:rotate-[24deg] group-hover:scale-110" />
          <Deco name="puzzle_piece" size={96} rotate={-20} className="absolute right-8 -top-4 w-7 opacity-90" />
        </>
      );
    case "stars":
      return (
        <>
          <Star color="sun" className="absolute -right-4 -top-6 w-12 rotate-12 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110" />
          <Sparkle color="#fff" className="absolute right-8 -top-3 w-6 transition-transform duration-300 group-hover:rotate-90" />
          <Star color="bubble" className="absolute -right-3 top-8 w-6 -rotate-12" />
        </>
      );
  }
}

function GroupsPanel() {
  const { t, locale } = useLanguage();
  const g = t.groupsFood.groups;
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-stretch">
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {kindergarten.groups.map((group, i) => {
          const style = GROUP_STYLES[group.theme];
          return (
            <li key={group.nameKey}>
              <m.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                className={`group card-toy relative flex h-full min-h-36 flex-col justify-between overflow-visible rounded-[1.75rem] p-4 pt-5 lg:min-h-[clamp(12rem,32svh,16rem)] lg:p-5 ${style.bg}`}
              >
                <GroupDecor theme={group.theme} />
                <span className="inline-flex w-fit items-center rounded-full border-2 border-ink bg-white px-3 py-1 text-sm font-extrabold">
                  {g.names[group.nameKey]}
                </span>
                <div className="mt-6">
                  <span className="block font-display text-[clamp(2.6rem,min(5vw,8svh),4rem)] font-extrabold leading-none">
                    {group.children}
                  </span>
                  <span className="mt-1 block text-lg font-bold">{plural(group.children, g.childrenLabel, locale)}</span>
                </div>
                <span aria-hidden="true" className={`absolute inset-x-4 bottom-3 h-1.5 rounded-full ${style.soft} opacity-70`} />
              </m.div>
            </li>
          );
        })}
      </ul>

      {/* Фото и итог */}
      <div className="card-toy relative flex flex-col justify-center gap-3 overflow-hidden rounded-[1.75rem] bg-white p-4 sm:flex-row sm:items-center sm:gap-6 lg:w-72 lg:p-3.5 lg:flex-col lg:items-stretch lg:gap-3">
        <Deco name="teddy_bear" size={96} className="absolute -bottom-3 -right-3 w-16 opacity-95" />
        <figure className="sm:w-1/2 lg:w-full">
          <Photo photo={sitePhotos.groups} alt={t.photos.groups.alt} className="h-auto w-full rounded-[1.1rem] border-2 border-ink" />
          <figcaption className="mt-1.5 text-center text-sm font-bold leading-tight text-ink-soft">{t.photos.groups.caption}</figcaption>
        </figure>
        <div className="grid gap-3 lg:gap-2">
        <p className="flex items-center gap-3 font-display text-xl font-extrabold leading-tight">
          <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-tangerine">
            <Users className="h-5 w-5" strokeWidth={2.4} />
          </span>
          {fill(g.total, { n: kindergarten.stats.children })}
        </p>
        <p className="flex items-center gap-3 pr-14 font-bold text-ink-soft lg:pr-0">
          <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-bubble text-ink">
            <Smile className="h-5 w-5" strokeWidth={2.4} />
          </span>
          {g.age}
        </p>
        </div>
      </div>
    </div>
  );
}

const MEALS = [
  { items: ["bowl_with_spoon", "glass_of_milk"], bg: "bg-sun", plate: "#FFF1C4" },
  { items: ["pot_of_food", "carrot"], bg: "bg-mint", plate: "#DDF7EA" },
  { items: ["cheese_wedge", "strawberry"], bg: "bg-sky", plate: "#DCF2FD" },
];

function FoodPanel() {
  const { t, locale } = useLanguage();
  const f = t.groupsFood.food;
  const menu = kindergarten.weeklyMenu;
  const [day, setDay] = useState(0);

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.6fr] lg:items-center">
      <div className="card-toy relative overflow-hidden rounded-[1.75rem] bg-tangerine p-5 text-center lg:p-7 lg:text-left">
        <Deco name="broccoli" size={96} rotate={-14} className="absolute -right-2 -top-2 w-14" />
        <p className="font-display text-[clamp(1.7rem,min(3vw,5.6svh),2.5rem)] font-extrabold leading-tight">
          {f.title}
        </p>
        <p className="mt-3 font-bold">{f.subtitle}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-1.5 lg:justify-start" role="img" aria-label={f.illustrationsLabel}>
          {["bowl_with_spoon", "tangerine", "carrot", "steaming_bowl", "glass_of_milk"].map((n) => (
            <span key={n} className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-white">
              <Deco name={n} size={64} className="h-8 w-8" />
            </span>
          ))}
        </div>
      </div>

      <div>
        <ol className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {MEALS.slice(0, kindergarten.stats.mealsPerDay).map((meal, i) => (
            <li key={i}>
              <m.div
                initial={{ opacity: 0, y: 16, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: i * 0.06, duration: 0.3 }}
                whileHover={{ y: -6 }}
                className={`group card-toy flex h-full items-center gap-4 rounded-[1.5rem] p-3 sm:flex-col sm:gap-3 sm:pb-4 sm:text-center ${meal.bg}`}
              >
                <span className="relative grid aspect-square w-20 shrink-0 place-items-center rounded-full border-[3px] border-ink sm:w-[78%] sm:max-w-36 shadow-[inset_0_-6px_0_rgba(41,51,77,0.08)]" style={{ background: meal.plate }}>
                  <span aria-hidden="true" className="absolute inset-[12%] rounded-full border-2 border-dashed border-ink/25" />
                  <Deco name={meal.items[0]} size={96} className="relative w-[52%] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                  <Deco name={meal.items[1]} size={64} className="absolute -bottom-1 -right-1 w-[34%] transition-transform duration-300 group-hover:rotate-12" />
                </span>
                <span className="font-display text-base font-extrabold leading-tight sm:text-lg">{fill(f.meal, { n: i + 1 })}</span>
              </m.div>
            </li>
          ))}
        </ol>

        {menu ? (
          <div className="card-toy mt-4 rounded-[1.5rem] bg-white p-4">
            <p className="flex items-center gap-2 font-display font-bold">
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
              {f.menuTitle}
            </p>
            <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto" role="group" aria-label={f.menuTitle}>
              {menu.map((d, i) => (
                <button
                  key={d.day}
                  type="button"
                  aria-pressed={i === day}
                  onClick={() => setDay(i)}
                  className={`shrink-0 rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${i === day ? "bg-sun" : "bg-white"}`}
                >
                  {f.days[d.day]}
                </button>
              ))}
            </div>
            <ol className="mt-3 grid gap-1 sm:grid-cols-3">
              {menu[day]?.meals.map((meal, i) => (
                <li key={i} className="text-sm">
                  <b>{fill(f.meal, { n: i + 1 })}:</b> {meal[locale]}
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <p className="mt-4 flex items-start gap-3 rounded-2xl border-2 border-dashed border-ink/40 bg-white/70 p-3 text-[0.95rem] font-semibold text-ink-soft" style={{ "--d": 0 } as CSSProperties}>
            <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-lilac-deep" aria-hidden="true" />
            {f.menuSoon}
          </p>
        )}
      </div>
    </div>
  );
}
