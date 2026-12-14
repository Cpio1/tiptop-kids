"use client";

import { Check, X } from "lucide-react";
import { useLanguage } from "./providers/LanguageProvider";
import { Deco } from "./DecorativeShapes";

/** Две карточки рекомендаций: «Как поддержать малыша» и «Чего лучше избегать» */
export function ParentRecommendations() {
  const { t } = useLanguage();
  const a = t.parents.adaptation;

  const cards = [
    {
      key: "support",
      title: a.supportTitle,
      items: a.support,
      bg: "bg-mint-soft",
      badge: "bg-mint",
      deco: "seedling",
      Icon: Check,
    },
    {
      key: "avoid",
      title: a.avoidTitle,
      items: a.avoid,
      bg: "bg-tangerine-soft",
      badge: "bg-tangerine",
      deco: "speech_balloon",
      Icon: X,
    },
  ] as const;

  return (
    <div className="mt-3 grid gap-3 md:grid-cols-2 lg:gap-4 short:gap-3">
      {cards.map(({ key, title, items, bg, badge, deco, Icon }) => (
        <section
          key={key}
          aria-labelledby={`parents-${key}-title`}
          className={`card-toy relative rounded-[1.25rem] p-3.5 sm:px-4 sm:py-3 ${bg} short:py-2.5`}
        >
          <Deco name={deco} size={64} rotate={12} className="absolute -right-2 -top-3 h-9 w-9 short:h-8 short:w-8" />
          <h3 id={`parents-${key}-title`} className="flex items-center gap-2 pr-8 text-[1.02rem] font-extrabold leading-tight lg:text-[1.08rem] short:text-[0.98rem]">
            <span aria-hidden="true" className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink ${badge}`}>
              <Icon className="h-4 w-4 text-ink" strokeWidth={3} />
            </span>
            {title}
          </h3>
          <ul className="mt-2 grid gap-1 short:mt-1.5 short:gap-0.5">
            {items.map((text) => (
              <li key={text} className="flex items-start gap-2 text-[0.9rem] leading-snug short:text-[0.84rem] short:leading-[1.3]">
                <span
                  aria-hidden="true"
                  className={`mt-[0.1rem] grid h-[1.15rem] w-[1.15rem] shrink-0 place-items-center rounded-full ${key === "support" ? "bg-mint-deep" : "bg-tangerine-deep"}`}
                >
                  <Icon className="h-3 w-3 text-white" strokeWidth={3.5} />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
