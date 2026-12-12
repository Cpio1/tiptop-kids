"use client";

import { m } from "framer-motion";
import { ArrowDown, Blocks, Languages, Smile, Users } from "lucide-react";
import { kindergarten, whatsappLink } from "@/config/kindergarten";
import { asset } from "@/lib/assets";
import { plural } from "@/lib/format";
import { useLanguage } from "./providers/LanguageProvider";
import { WhatsAppIcon } from "./BrandIcons";
import { Cloud, Deco, Dot, RainbowArc, Sparkle, Squiggle, Star, ToyCube, Triangle } from "./DecorativeShapes";

const BRAND = "«ТірТор»";
const BRAND_COLORS = ["#E2622A", "#2A9BD3", "#7B5BE0", "#25A26B", "#E0487A", "#D89A00"];

/** Подсвечивает название «ТірТор» разными цветами внутри заголовка */
function BrandTitle({ text }: { text: string }) {
  const [before, after] = text.split(BRAND);
  if (after === undefined) return <>{text}</>;
  return (
    <>
      {before}
      <span className="whitespace-nowrap">
        «
        {"ТірТор".split("").map((ch, i) => (
          <span key={i} className="inline-block" style={{ color: BRAND_COLORS[i], transform: `rotate(${i % 2 ? 3 : -3}deg)` }}>
            {ch}
          </span>
        ))}
        »
      </span>
      {after}
    </>
  );
}

export function Hero() {
  const { t, locale } = useLanguage();
  const s = kindergarten.stats;

  const stats = [
    { icon: Blocks, value: String(s.groups), label: plural(s.groups, t.hero.stats.groups, locale), bg: "bg-sun", tilt: "-rotate-2" },
    { icon: Users, value: String(s.children), label: plural(s.children, t.hero.stats.children, locale), bg: "bg-sky", tilt: "rotate-1" },
    { icon: Smile, value: `${s.ageFrom}–${s.ageTo}`, label: t.hero.stats.age, bg: "bg-mint", tilt: "-rotate-1" },
    { icon: Languages, value: String(s.languages), label: plural(s.languages, t.hero.stats.languages, locale), bg: "bg-bubble", tilt: "rotate-2" },
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex flex-col overflow-hidden bg-cream pt-[var(--header-h)] lg:min-h-[100svh]"
    >
      {/* Фон */}
      <div aria-hidden="true" className="bg-dots absolute inset-0 -z-20 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute -right-[18%] -top-[10%] -z-10 h-[80%] w-[70%] rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-sun-soft lg:-right-[8%] lg:w-[58%]"
      />
      <div aria-hidden="true" className="absolute -left-24 bottom-10 -z-10 h-64 w-64 rounded-full bg-bubble-soft" />
      <Squiggle color="#B7A0F8" className="absolute left-[4%] top-[18%] -z-10 hidden w-24 opacity-80 md:block" />
      <Sparkle color="#FFD65A" className="absolute left-[44%] top-[14%] -z-10 hidden h-7 w-7 lg:block" />
      <Dot color="mint" className="absolute bottom-[30%] left-[46%] -z-10 hidden h-5 w-5 lg:block" />

      <div className="container-page grid flex-1 items-center gap-6 pt-6 pb-4 lg:grid-cols-[1.08fr_1fr] lg:gap-8 lg:pt-4 short:pt-2">
        {/* Левая часть */}
        <div className="relative z-10 max-w-2xl text-center lg:text-left">
          <m.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow mb-4 short:mb-3"
          >
            <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full bg-mint">
              <Star color="sun" className="h-4 w-4" />
            </span>
            {t.hero.badge}
          </m.p>

          <h1
            id="hero-title"
            className="text-[clamp(2.1rem,min(5vw,6.4svh),3.9rem)] font-extrabold leading-[1.06]"
          >
            <BrandTitle text={t.hero.title} />
          </h1>

          <p className="relative mt-3 inline-block font-display text-[clamp(1.25rem,min(2.4vw,3.6svh),2rem)] font-bold leading-tight text-tangerine-deep short:mt-2">
            {t.hero.slogan}
            <Squiggle color="#FFD65A" className="absolute -bottom-3 left-1/2 h-3 w-32 -translate-x-1/2 lg:left-0 lg:translate-x-0" />
          </p>

          <p className="mx-auto mt-5 max-w-xl text-[clamp(1rem,min(1.3vw,2.3svh),1.2rem)] text-ink-soft lg:mx-0 short:mt-4">
            {t.hero.description}
          </p>

          <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start short:mt-5">
            <m.a
              href={whatsappLink(0, t.whatsapp.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-toy bg-sun text-ink"
              whileHover={{ rotate: -1.5 }}
            >
              <WhatsAppIcon className="h-5 w-5 text-wa-deep" />
              {t.hero.ctaPrimary}
            </m.a>
            <a href="#about" className="btn-toy group bg-white text-ink">
              {t.hero.ctaSecondary}
              <ArrowDown className="h-5 w-5 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Правая часть: композиция из игрушек */}
        <HeroArt label={t.hero.artLabel} />
      </div>

      {/* Статистика */}
      <div className="container-page relative z-10 pb-12 lg:pb-[clamp(2.5rem,6svh,4rem)]">
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label, bg, tilt }, i) => (
            <m.li
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }}
              whileHover={{ y: -4, rotate: 0 }}
              className={`card-toy flex items-center gap-3 px-3 py-3 sm:px-4 ${bg} ${tilt} lg:rotate-0 short:py-2`}
            >
              <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-white sm:h-11 sm:w-11">
                <Icon className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block font-display text-[clamp(1.5rem,min(2.4vw,4svh),2.1rem)] font-extrabold leading-none">
                  {value}
                </span>
                <span className="mt-1 block text-sm font-bold sm:text-[0.95rem]">{label}</span>
              </span>
            </m.li>
          ))}
        </ul>
      </div>

    </section>
  );
}

function HeroArt({ label }: { label: string }) {
  const photo = kindergarten.photos.hero;
  return (
    <div
      role="img"
      aria-label={label}
      className="relative mx-auto aspect-[1/0.92] w-full max-w-[min(92vw,420px)] sm:max-w-[460px] lg:max-w-[min(100%,calc((100svh-var(--header-h)-170px)*1.08))]"
    >
      {/* Радуга за аркой */}
      <RainbowArc className="absolute left-[8%] top-[2%] w-[84%]" />

      {/* Арка-окно (место под будущую фотографию) */}
      <m.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-[6%] left-[20%] h-[72%] w-[60%] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border-[3px] border-ink bg-gradient-to-b from-sky-soft to-mint-soft shadow-[0_6px_0_0_var(--color-ink)]"
      >
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(photo)} alt="" className="h-full w-full object-cover" fetchPriority="high" />
        ) : (
          <>
            <Cloud className="absolute left-[6%] top-[18%] w-[34%] deco-float" />
            <Cloud className="absolute right-[4%] top-[34%] w-[26%] deco-float-alt" fill="#FFF9EE" />
            <div className="absolute inset-x-0 bottom-0 h-[26%] rounded-t-[50%] border-t-[3px] border-ink bg-mint" />
            <Deco name="teddy_bear" size={192} eager className="absolute bottom-[6%] left-1/2 w-[62%] -translate-x-1/2 drop-shadow-[0_8px_10px_rgba(41,51,77,0.25)]" />
          </>
        )}
      </m.div>

      {/* Кубики: наклоняются при наведении и «сплющиваются» при нажатии */}
      <div className="absolute bottom-0 left-0 aspect-square w-[36%]">
        <m.div whileHover={{ rotate: -10, scale: 1.06 }} whileTap={{ scaleY: 0.86, scaleX: 1.1 }} className="absolute bottom-0 left-0 w-[52%] origin-bottom cursor-pointer">
          <ToyCube color="tangerine" letter="Ә" letter2="Б" className="w-full" />
        </m.div>
        <m.div whileHover={{ rotate: 8, scale: 1.06 }} whileTap={{ scaleY: 0.86, scaleX: 1.1 }} className="absolute bottom-0 left-[48%] w-[52%] origin-bottom cursor-pointer">
          <ToyCube color="sky" letter="Қ" letter2="Ө" className="w-full" />
        </m.div>
        <m.div whileHover={{ rotate: -6, y: -8 }} whileTap={{ scaleY: 0.86, scaleX: 1.1 }} className="absolute bottom-[46%] left-[24%] w-[52%] origin-bottom cursor-pointer">
          <ToyCube color="mint" letter="Ү" letter2="І" className="w-full" />
        </m.div>
      </div>

      {/* Плавающие предметы */}
      <Deco name="pencil" size={96} eager rotate={-20} float="slow" className="absolute left-[2%] top-[22%] w-[18%]" />
      <Deco name="puzzle_piece" size={96} eager rotate={14} float="alt" delay={1} className="absolute right-[1%] top-[16%] w-[18%]" />
      <Deco name="balloon" size={96} eager rotate={8} float="slow" delay={0.6} className="absolute right-[-2%] top-[-4%] w-[15%]" />
      <Deco name="crayon" size={96} eager rotate={30} float="alt" delay={1.4} className="absolute bottom-[10%] right-[0%] w-[17%]" />
      <Deco name="sun_with_face" size={96} eager float="alt" delay={0.3} className="absolute left-[-2%] top-[-2%] w-[16%]" />

      <Star color="lilac" className="absolute right-[14%] top-[50%] w-[9%] animate-[var(--animate-sway)]" />
      <Star color="sun" className="absolute left-[12%] top-[46%] w-[7%] rotate-12" />
      <Triangle color="bubble" className="absolute bottom-[30%] right-[10%] w-[7%] -rotate-12" />
      <Sparkle color="#fff" className="absolute left-[46%] top-[12%] w-[6%]" />
    </div>
  );
}
