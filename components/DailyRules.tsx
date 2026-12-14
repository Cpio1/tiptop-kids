"use client";

import { m } from "framer-motion";
import { Clock, MessagesSquare, MoonStar, Shirt, Sparkles, Stethoscope, type LucideIcon } from "lucide-react";
import { fill } from "@/lib/format";
import { useLanguage } from "./providers/LanguageProvider";

const RULES: { icon: LucideIcon; bg: string; soft: string; num: string }[] = [
  { icon: MoonStar, bg: "bg-lilac", soft: "bg-lilac-soft", num: "text-lilac-deep" },
  { icon: Clock, bg: "bg-sky", soft: "bg-sky-soft", num: "text-sky-deep" },
  { icon: Shirt, bg: "bg-sun", soft: "bg-sun-soft", num: "text-sun-deep" },
  { icon: Stethoscope, bg: "bg-mint", soft: "bg-mint-soft", num: "text-mint-deep" },
  { icon: MessagesSquare, bg: "bg-tangerine", soft: "bg-tangerine-soft", num: "text-tangerine-deep" },
  { icon: Sparkles, bg: "bg-bubble", soft: "bg-bubble-soft", num: "text-bubble-deep" },
];

/** Вкладка «6 ежедневных правил»: сетка 3 × 2 на компьютере */
export function DailyRules() {
  const { t } = useLanguage();
  const r = t.parents.rules;

  return (
    <ol className="grid gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 lg:gap-4 short:gap-3">
      {r.items.map((item, i) => {
        const { icon: Icon, bg, soft, num } = RULES[i];
        return (
          <li key={item.title}>
            <m.article
              whileHover={{ y: -4 }}
              className={`card-toy relative flex h-full items-start gap-3 overflow-hidden rounded-[1.25rem] p-3 sm:flex-col sm:gap-2 sm:p-4 ${soft} short:gap-1.5 short:p-3`}
            >
              <div className="flex shrink-0 items-center gap-2 sm:w-full sm:justify-between">
                <span
                  aria-hidden="true"
                  className={`font-display text-[2.1rem] leading-none font-extrabold ${num} [-webkit-text-stroke:1.5px_var(--color-ink)] [paint-order:stroke] sm:text-[2.6rem] short:text-[2.1rem]`}
                >
                  {i + 1}
                </span>
                <span className="sr-only">{fill(r.numberLabel, { n: i + 1 })}:</span>
                <span aria-hidden="true" className={`hidden h-10 w-10 place-items-center rounded-xl border-2 border-ink ${bg} sm:grid short:h-9 short:w-9`}>
                  <Icon className="h-5 w-5" strokeWidth={2.4} />
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="text-[1rem] font-extrabold leading-tight lg:text-[1.08rem] short:text-[1rem]">{item.title}</h3>
                <p className="mt-1 text-[0.9rem] leading-snug text-ink-soft short:text-[0.86rem]">{item.text}</p>
              </div>
            </m.article>
          </li>
        );
      })}
    </ol>
  );
}
