"use client";

import { parentPhotos } from "@/config/parents";
import { asset } from "@/lib/assets";
import { useLanguage } from "./providers/LanguageProvider";
import { Deco, Sparkle, Star } from "./DecorativeShapes";

const TILT = ["-rotate-[4deg]", "rotate-[3.5deg]"];
const TAPE = ["bg-sun/80 -rotate-[6deg]", "bg-sky/75 rotate-[5deg]"];
/** На компьютере фото чуть смещены друг относительно друга, как на доске */
const OFFSET = ["lg:self-start", "lg:-mt-8 lg:self-end short:-mt-7"];

/**
 * Две фотографии в стиле Polaroid. На компьютере — колонка справа,
 * на телефоне — небольшая карусель с прокруткой пальцем (scroll-snap).
 */
export function ParentPhotos() {
  const { t } = useLanguage();
  const p = t.parents.photos;

  return (
    <div className="relative">
      <Star color="sun" className="absolute -left-1 top-1 z-20 hidden w-8 rotate-12 lg:block short:w-6" />
      <Sparkle color="#B7A0F8" className="absolute -right-1 bottom-4 z-20 hidden w-7 lg:block" />

      <ul
        aria-label={p.label}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-3 pt-4 lg:mx-0 lg:snap-none lg:flex-col lg:overflow-visible lg:p-0 lg:pt-2"
      >
        {parentPhotos.map((photo, i) => {
          const caption = p.captions[i] ?? "";
          return (
            <li
              key={i}
              className={`w-[62%] max-w-[15rem] shrink-0 snap-center sm:w-[42%] lg:w-[min(88%,calc((100svh-var(--header-h))*0.3))] lg:max-w-[17.5rem] ${OFFSET[i % 2]}`}
            >
              <figure
                className={`group relative rounded-2xl bg-white p-2.5 pb-3 shadow-[0_14px_28px_-14px_rgb(41_51_77/0.45),0_2px_6px_rgb(41_51_77/0.12)] ring-1 ring-ink/10 transition-transform duration-300 ease-[var(--ease-soft)] hover:-translate-y-1.5 hover:rotate-0 hover:scale-[1.03] ${TILT[i % 2]} short:p-2 short:pb-2.5`}
              >
                {/* Декоративный скотч */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rounded-sm ring-1 ring-ink/15 ${TAPE[i % 2]}`}
                />
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  {photo.src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={asset(photo.src)}
                      alt={caption}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className={`absolute inset-0 grid place-items-center bg-gradient-to-br ${photo.placeholder.bg}`}>
                      <div aria-hidden="true" className="bg-dots absolute inset-0" />
                      <Deco
                        name={photo.placeholder.main}
                        size={128}
                        className="relative w-[42%] drop-shadow-[0_6px_6px_rgba(41,51,77,0.2)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                      />
                      <Deco name={photo.placeholder.extra} size={64} rotate={12} className="absolute right-[9%] top-[9%] w-[20%]" />
                      <span className="absolute bottom-2 left-2 rounded-full border-[1.5px] border-ink/60 bg-white/90 px-2 py-0.5 text-[0.7rem] font-bold text-ink-soft">
                        {t.common.photoSoon}
                      </span>
                    </div>
                  )}
                </div>
                <figcaption className="mt-2 text-center font-display text-[0.9rem] font-bold leading-tight text-ink short:mt-1.5 short:text-[0.82rem]">
                  {caption}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
