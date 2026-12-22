"use client";

import { useId, useState, type CSSProperties } from "react";
import { Backpack, HeartHandshake, ListChecks } from "lucide-react";
import { useLanguage } from "./providers/LanguageProvider";
import { SectionHeading } from "./SectionHeading";
import { Dot, Ring, Sparkle, Star, ToyCube, Triangle, Wave } from "./DecorativeShapes";
import { ParentsTabs, type ParentsTab } from "./ParentsTabs";
import { AdaptationCards } from "./AdaptationCards";
import { ParentRecommendations } from "./ParentRecommendations";
import { LeaveAtHome } from "./LeaveAtHome";
import { DailyRules } from "./DailyRules";
import { ParentPhotos } from "./ParentPhotos";

type Tab = "adaptation" | "leave" | "rules";
const ORDER: Tab[] = ["adaptation", "leave", "rules"];

/** Раздел «Родителям»: памятки для родителей в трёх вкладках и фотографии справа */
export function Parents() {
  const { t } = useLanguage();
  const p = t.parents;
  const baseId = useId();
  const [tab, setTab] = useState<Tab>("adaptation");
  const activeIndex = ORDER.indexOf(tab);

  const tabs: ParentsTab<Tab>[] = [
    { id: "adaptation", label: p.tabs.adaptation, icon: HeartHandshake, active: "bg-tangerine", idle: "bg-tangerine-soft" },
    { id: "leave", label: p.tabs.leave, icon: Backpack, active: "bg-sky", idle: "bg-sky-soft" },
    { id: "rules", label: p.tabs.rules, icon: ListChecks, active: "bg-mint", idle: "bg-mint-soft" },
  ];

  return (
    <section id="parents" aria-labelledby="parents-title" className="section-screen compact-screen bg-bubble-soft">
      <Wave fill="#FFEAF1" placement="top" variant={2} />
      <div aria-hidden="true" className="bg-dots absolute inset-0 -z-20 opacity-50" />

      {/* Декор: кубики, звёздочки и фигуры (на телефоне — меньше и реже) */}
      <ToyCube color="sky" letter="А" className="absolute left-[2%] top-[7%] -z-10 hidden w-12 -rotate-6 md:block short:w-10" />
      <ToyCube color="sun" letter="Ә" className="absolute right-[2.5%] top-[6%] -z-10 w-8 rotate-6 md:w-11 short:w-9" />
      <Star color="lilac" className="absolute left-[9%] top-[20%] -z-10 hidden w-7 rotate-12 lg:block" />
      <Sparkle color="#FFD65A" className="absolute right-[12%] top-[15%] -z-10 hidden w-6 md:block" />
      <Triangle color="mint" className="absolute bottom-[6%] left-[2%] -z-10 hidden w-8 -rotate-12 md:block" />
      <Ring color="tangerine" className="absolute bottom-[4%] right-[2%] -z-10 w-8 md:w-10" />
      <Dot color="sky" className="absolute left-[4%] top-[3%] -z-10 w-4 md:hidden" />

      <div className="container-page">
        <SectionHeading id="parents-title" eyebrow={p.eyebrow} title={p.title} color="bubble" align="center" className="max-w-5xl">
          <p className="mx-auto mt-2 max-w-4xl text-[clamp(0.92rem,min(1.15vw,2.1svh),1.05rem)] leading-snug text-ink-soft short:mt-1">
            {p.subtitle}
          </p>
        </SectionHeading>

        <div className="mt-5 lg:mt-[clamp(0.75rem,1.9svh,1.25rem)]" data-reveal style={{ "--d": 1 } as CSSProperties}>
          <ParentsTabs tabs={tabs} value={tab} onChange={setTab} label={p.tabsLabel} baseId={baseId} />
        </div>

        <div className="mt-4 grid gap-6 lg:mt-[clamp(0.75rem,1.9svh,1.25rem)] lg:grid-cols-[minmax(0,69fr)_minmax(0,31fr)] lg:items-start lg:gap-7 xl:gap-9">
          {/*
            Основной контент. На компьютере все три панели лежат в одной ячейке сетки:
            высота блока не меняется при переключении, и заголовок не «прыгает».
            Неактивные панели скрыты (visibility: hidden) и недоступны с клавиатуры.
          */}
          <div className="relative lg:grid">
            {ORDER.map((id, i) => {
              const active = id === tab;
              const shift = i < activeIndex ? "lg:-translate-x-6" : "lg:translate-x-6";
              return (
                <div
                  key={id}
                  id={`${baseId}-panel-${id}`}
                  role="tabpanel"
                  aria-labelledby={`${baseId}-tab-${id}`}
                  aria-hidden={!active}
                  tabIndex={active ? 0 : -1}
                  className={`rounded-[1.25rem] transition-[opacity,transform,visibility] duration-[240ms] ease-[var(--ease-soft)] focus-visible:outline-offset-4 lg:[grid-area:1/1] ${
                    active
                      ? "visible animate-[parents-in_240ms_var(--ease-soft)] opacity-100 lg:translate-x-0 lg:animate-none"
                      : `invisible hidden opacity-0 lg:block ${shift}`
                  }`}
                >
                  {id === "adaptation" && (
                    <>
                      <AdaptationCards />
                      <ParentRecommendations />
                    </>
                  )}
                  {id === "leave" && <LeaveAtHome />}
                  {id === "rules" && <DailyRules />}
                </div>
              );
            })}
          </div>

          {/* Фотографии: справа на компьютере, внизу на телефоне */}
          <div data-reveal="right" className="lg:pt-1">
            <ParentPhotos />
          </div>
        </div>
      </div>
    </section>
  );
}
