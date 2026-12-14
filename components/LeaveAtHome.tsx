"use client";

import type { CSSProperties } from "react";
import { m } from "framer-motion";
import { Candy, Gamepad2, Gem, Info, Paperclip, Pill, Scissors, X, type LucideIcon } from "lucide-react";
import { useLanguage } from "./providers/LanguageProvider";

const ITEMS: { icon: LucideIcon; bg: string; soft: string; rotate: number }[] = [
  { icon: Gamepad2, bg: "bg-sky", soft: "bg-sky-soft", rotate: -6 },
  { icon: Paperclip, bg: "bg-sun", soft: "bg-sun-soft", rotate: 5 },
  { icon: Scissors, bg: "bg-tangerine", soft: "bg-tangerine-soft", rotate: -4 },
  { icon: Pill, bg: "bg-mint", soft: "bg-mint-soft", rotate: 6 },
  { icon: Candy, bg: "bg-bubble", soft: "bg-bubble-soft", rotate: -5 },
  { icon: Gem, bg: "bg-lilac", soft: "bg-lilac-soft", rotate: 4 },
];

/** Вкладка «Что лучше оставить дома»: шесть карточек и подсказка внизу */
export function LeaveAtHome() {
  const { t } = useLanguage();
  const l = t.parents.leave;

  return (
    <div>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:gap-4 short:gap-3">
        {l.items.map((text, i) => {
          const { icon: Icon, bg, soft, rotate } = ITEMS[i];
          return (
            <li key={text}>
              <m.div
                whileHover={{ y: -4, rotate: i % 2 ? 1 : -1 }}
                className={`card-toy flex h-full flex-col items-center gap-2 rounded-[1.25rem] p-3 text-center sm:p-4 ${soft} lg:min-h-[9.5rem] short:min-h-0 short:p-3`}
              >
                <span aria-hidden="true" className="relative mt-1">
                  <span
                    className={`grid h-14 w-14 place-items-center rounded-[1.1rem] border-2 border-ink ${bg} shadow-[0_3px_0_0_var(--color-ink)] lg:h-16 lg:w-16 short:h-12 short:w-12`}
                    style={{ rotate: `${rotate}deg` } as CSSProperties}
                  >
                    <Icon className="h-7 w-7 text-ink lg:h-8 lg:w-8 short:h-6 short:w-6" strokeWidth={2.2} />
                  </span>
                  {/* «Запрещающий» значок */}
                  <span className="absolute -bottom-1.5 -right-2 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-white">
                    <X className="h-3.5 w-3.5 text-tangerine-deep" strokeWidth={3.5} />
                  </span>
                </span>
                <span className="text-[0.88rem] font-bold leading-snug sm:text-[0.95rem] short:text-[0.88rem]">{text}</span>
              </m.div>
            </li>
          );
        })}
      </ul>

      <div className="mt-3 flex items-start gap-3 rounded-[1.25rem] border-2 border-ink bg-white p-3 sm:p-4 lg:mt-4 short:mt-3 short:p-3">
        <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-sky">
          <Info className="h-5 w-5" strokeWidth={2.5} />
        </span>
        <div>
          <p className="text-[0.95rem] font-bold leading-snug short:text-[0.9rem]">{l.note}</p>
          <p className="mt-1 text-[0.8rem] font-semibold leading-snug text-ink-soft">{l.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
