"use client";

import { m } from "framer-motion";
import { ExternalLink, FileText, Lock } from "lucide-react";
import { kindergarten } from "@/config/kindergarten";
import { useLanguage } from "./providers/LanguageProvider";
import { SectionHeading } from "./SectionHeading";
import { Deco, Dot, Sparkle, Star, Wave } from "./DecorativeShapes";

/** Декоративная папка с листами бумаги */
function Folder({ color, tab, className, delay = 0 }: { color: string; tab: string; className: string; delay?: number }) {
  return (
    <m.div
      whileHover={{ y: -10, rotate: 0 }}
      whileTap={{ scaleY: 0.95, scaleX: 1.03 }}
      className={`group absolute ${className}`}
      data-reveal="pop"
      style={{ "--d": delay } as React.CSSProperties}
    >
      {/* Лист бумаги, выглядывающий из папки */}
      <div className="absolute inset-x-[12%] -top-[22%] h-[70%] rounded-xl border-[3px] border-ink bg-white p-3 transition-transform duration-300 group-hover:-translate-y-3 group-hover:rotate-2">
        <span className="block h-2 w-2/3 rounded-full bg-ink/15" />
        <span className="mt-2 block h-2 w-full rounded-full bg-ink/10" />
        <span className="mt-2 block h-2 w-5/6 rounded-full bg-ink/10" />
        <span className="mt-2 block h-2 w-1/2 rounded-full bg-ink/10" />
      </div>
      {/* Вкладка папки */}
      <div className="absolute -top-[9%] left-[6%] h-[16%] w-[38%] rounded-t-xl border-[3px] border-b-0 border-ink" style={{ background: tab }} />
      {/* Тело папки */}
      <div
        className="relative h-full w-full rounded-[1.25rem] rounded-tl-none border-[3px] border-ink shadow-[0_5px_0_0_var(--color-ink)]"
        style={{ background: color }}
      >
        <span className="absolute bottom-[14%] left-[10%] h-[18%] w-[34%] rounded-lg border-2 border-ink bg-white/80" />
      </div>
    </m.div>
  );
}

export function Documents() {
  const { t } = useLanguage();
  const url = kindergarten.documentsUrl;

  return (
    <section id="documents" aria-labelledby="documents-title" className="section-screen bg-mint-soft">
      <Wave fill="#DDF7EA" placement="top" variant={3} />
      <div aria-hidden="true" className="bg-grid-paper absolute inset-0 -z-20 opacity-50" />
      <Dot color="sun" className="absolute right-[6%] top-[12%] -z-10 w-7" />
      <Star color="lilac" className="absolute bottom-[10%] right-[4%] -z-10 hidden w-10 md:block" />

      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Композиция из папок */}
        <div className="relative mx-auto aspect-[1.2/1] w-full order-last max-w-[min(80vw,340px)] sm:max-w-[460px] lg:max-w-[min(100%,calc((100svh-var(--header-h))*0.75))]" aria-hidden="true">
          <Folder color="#B7A0F8" tab="#9175EC" className="left-[2%] top-[34%] h-[52%] w-[52%] -rotate-[8deg]" delay={0} />
          <Folder color="#65C7F7" tab="#34A4DC" className="left-[44%] top-[26%] h-[56%] w-[54%] rotate-[6deg]" delay={1} />
          <Folder color="#FFD65A" tab="#F4B92E" className="left-[20%] top-[50%] h-[48%] w-[56%] -rotate-[2deg]" delay={2} />
          <Deco name="paperclip" size={96} rotate={-30} className="absolute left-[52%] top-[12%] w-[16%]" />
          <Deco name="pencil" size={96} rotate={-50} float="slow" className="absolute -right-[2%] bottom-[2%] w-[22%]" />
          <Deco name="memo" size={96} rotate={12} float="alt" className="absolute left-[2%] top-[4%] w-[18%]" />
          <Sparkle color="#FFB8CE" className="absolute left-[38%] top-[10%] w-[7%]" />
        </div>

        <div className="text-center lg:text-left">
          <SectionHeading id="documents-title" eyebrow={t.documents.eyebrow} title={t.documents.title} color="mint" />
          <div className="card-toy relative mt-6 rounded-[1.75rem] bg-white p-5 text-left sm:p-6" data-reveal>
            <span aria-hidden="true" className="absolute -top-4 right-6 h-8 w-20 rotate-6 rounded-md bg-bubble/80 ring-2 ring-ink/15" />
            <p className="flex items-start gap-3 text-[1.05rem] font-bold">
              <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-mint">
                <FileText className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="pt-2">{url ? t.documents.available : t.documents.empty}</span>
            </p>
            <div className="mt-5 flex flex-col items-start gap-2">
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" className="btn-toy bg-sun text-ink">
                  {t.documents.button}
                  <ExternalLink className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only"> {t.common.newTab}</span>
                </a>
              ) : (
                <button type="button" disabled aria-describedby="documents-hint" className="btn-toy bg-white text-ink">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                  {t.documents.button}
                </button>
              )}
              <p id="documents-hint" className="text-sm font-semibold text-ink-soft">
                {url ? t.documents.opensNewTab : t.documents.disabledHint}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
