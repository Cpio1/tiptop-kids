"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { galleryImages, type GalleryImage } from "@/config/gallery";
import { kindergarten } from "@/config/kindergarten";
import { asset } from "@/lib/assets";
import { fill } from "@/lib/format";
import { useSwipe } from "@/hooks/useSwipe";
import { useLanguage } from "./providers/LanguageProvider";
import { SectionHeading } from "./SectionHeading";
import { InstagramIcon } from "./BrandIcons";
import { Deco, Ring, Sparkle, Squiggle, Star, Triangle, Wave } from "./DecorativeShapes";
import { Lightbox } from "./Lightbox";

/** Сколько миниатюр показывать рядом с основной фотографией (окно, а не весь список) */
const THUMBS = 4;

export function Gallery() {
  const { t } = useLanguage();
  const images = galleryImages;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-screen bg-bubble-soft">
      <Wave fill="#FFEAF1" placement="top" variant={2} />
      <div aria-hidden="true" className="bg-dots absolute inset-0 -z-20 opacity-50" />
      <Ring color="sky" className="absolute right-[5%] top-[8%] -z-10 w-12" />
      <Triangle color="sun" className="absolute left-[3%] top-[30%] -z-10 hidden w-8 rotate-12 md:block" />
      <Squiggle color="#B7A0F8" className="absolute bottom-[8%] right-[10%] -z-10 hidden w-24 md:block" />
      <Deco name="camera_with_flash" size={96} rotate={-12} float="slow" className="absolute bottom-[10%] left-[3%] -z-10 hidden w-14 xl:block" />

      <div className="container-page">
        <SectionHeading id="gallery-title" eyebrow={t.gallery.eyebrow} title={t.gallery.title} color="bubble" align="center" className="max-w-3xl" />
        <div className="mt-8 short:mt-5">
          {images.length ? <GalleryCarousel images={images} /> : <GalleryEmpty />}
        </div>
      </div>
    </section>
  );
}

function GalleryEmpty() {
  const { t } = useLanguage();
  const frames = [
    { icon: "framed_picture", bg: "bg-sky", rot: "-rotate-6", cls: "hidden sm:block" },
    { icon: "camera_with_flash", bg: "bg-sun", rot: "rotate-2", cls: "" },
    { icon: "teddy_bear", bg: "bg-mint", rot: "rotate-6", cls: "hidden sm:block" },
  ];
  return (
    <div className="relative mx-auto max-w-4xl text-center">
      <div className="flex items-end justify-center gap-3 sm:gap-6" aria-hidden="true">
        {frames.map((f, i) => (
          <m.div
            key={f.icon}
            whileHover={{ y: -8, rotate: 0 }}
            className={`${f.cls} ${f.rot} card-toy rounded-[1.5rem] bg-white p-2.5 pb-7 ${i === 1 ? "w-56 sm:w-64" : "w-44 sm:w-48"}`}
            data-reveal="pop"
            style={{ "--d": i } as React.CSSProperties}
          >
            <div className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl ${f.bg}`}>
              <div className="bg-dots absolute inset-0 opacity-60" />
              <Deco name={f.icon} size={96} className={`relative ${i === 1 ? "w-24" : "w-16"}`} />
            </div>
          </m.div>
        ))}
      </div>
      <Star color="sun" className="absolute -top-4 left-[12%] w-10 rotate-12" />
      <Sparkle color="#FFB8CE" className="absolute right-[14%] top-0 w-8" />

      <p className="mx-auto mt-8 max-w-xl font-display text-[clamp(1.15rem,2.2vw,1.5rem)] font-bold leading-snug" data-reveal>
        {t.gallery.empty}
      </p>
      <a
        href={kindergarten.instagram.url}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-toy mt-5 bg-white text-ink"
        data-reveal
      >
        <InstagramIcon className="h-5 w-5 text-bubble-deep" />
        {t.gallery.instagramCta}
        <span className="sr-only"> {t.common.newTab}</span>
      </a>
    </div>
  );
}

function GalleryCarousel({ images }: { images: GalleryImage[] }) {
  const { t, locale } = useLanguage();
  const total = images.length;
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const goTo = useCallback(
    (next: number, direction?: number) => {
      setState(([cur]) => {
        const n = ((next % total) + total) % total;
        return [n, direction ?? (n > cur ? 1 : -1)];
      });
    },
    [total],
  );
  const step = (d: 1 | -1) => goTo(index + d, d);
  const swipe = useSwipe({ onLeft: () => step(1), onRight: () => step(-1), onTap: () => setLightbox(index) });

  // Окно миниатюр: следующие THUMBS фотографий после текущей (по кругу)
  const thumbs = Array.from({ length: Math.min(THUMBS, total - 1) }, (_, i) => (index + 1 + i) % total);
  const image = images[index];
  const counter = fill(t.gallery.counter, { current: index + 1, total });

  // Индикатор: не более 7 точек, окно вокруг текущей
  const dotWindow = Math.min(7, total);
  const dotStart = Math.min(Math.max(0, index - Math.floor(dotWindow / 2)), total - dotWindow);
  const dots = Array.from({ length: dotWindow }, (_, i) => dotStart + i);

  return (
    <div className="grid gap-4 md:grid-cols-[1.7fr_1fr] md:gap-5">
      {/* Основная фотография */}
      <div className="relative">
        <div
          className="card-toy relative aspect-[4/3] max-h-[clamp(16rem,58svh,34rem)] w-full touch-pan-y overflow-hidden rounded-[2rem] bg-white select-none md:aspect-auto md:h-[clamp(18rem,50svh,30rem)]"
        >
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <m.button
              key={image.src}
              type="button"
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              {...swipe}
              onClick={(e) => {
                // Клик мышью/клавиатурой открывает lightbox (тап обрабатывает useSwipe)
                if (e.detail === 0) setLightbox(index);
              }}
              aria-label={fill(t.gallery.open, { alt: image.alt[locale] })}
              className="group absolute inset-0 cursor-zoom-in"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(image.src)}
                alt={image.alt[locale]}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-white/90 opacity-90 transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                <Maximize2 className="h-5 w-5 text-ink" />
              </span>
            </m.button>
          </AnimatePresence>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t.gallery.prev}
                className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-ink bg-white shadow-[0_3px_0_0_var(--color-ink)] transition-transform active:scale-90"
              >
                <ChevronLeft className="h-6 w-6" strokeWidth={2.6} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={t.gallery.next}
                className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-ink bg-white shadow-[0_3px_0_0_var(--color-ink)] transition-transform active:scale-90"
              >
                <ChevronRight className="h-6 w-6" strokeWidth={2.6} />
              </button>
            </>
          )}
        </div>

        {/* Индикатор положения */}
        <div className="mt-4 flex items-center justify-center gap-3 md:justify-start">
          <span className="rounded-full border-2 border-ink bg-white px-3 py-0.5 font-display text-sm font-bold" aria-live="polite">
            {counter}
          </span>
          {total > 1 && (
            <div className="flex items-center gap-1.5">
              {dots.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => goTo(d)}
                  aria-label={fill(t.gallery.goTo, { n: d + 1 })}
                  aria-current={d === index ? "true" : undefined}
                  className="grid h-6 w-6 place-items-center"
                >
                  <span
                    className={`block h-2.5 rounded-full border-2 border-ink transition-all duration-300 ${d === index ? "w-6 bg-tangerine" : "w-2.5 bg-white"}`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Миниатюры (только на планшетах и компьютерах) */}
      {thumbs.length > 0 && (
        <ul className="hidden grid-cols-2 content-start gap-4 md:grid">
          {thumbs.map((ti, i) => (
            <li key={`${ti}-${images[ti].src}`}>
              <m.button
                type="button"
                onClick={() => goTo(ti, 1)}
                whileHover={{ y: -4, rotate: i % 2 ? 1.5 : -1.5 }}
                whileTap={{ scale: 0.96 }}
                aria-label={fill(t.gallery.goTo, { n: ti + 1 })}
                className="card-toy block aspect-square w-full max-h-[clamp(7rem,24svh,14rem)] overflow-hidden rounded-[1.4rem] bg-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(images[ti].src)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </m.button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </div>
  );
}
