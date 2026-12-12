import { ToyCube } from "./DecorativeShapes";

/** Стилизованное текстовое название «ТірТор» (пока нет официального логотипа) */
const LETTERS = [
  { ch: "Т", c: "#E2622A" },
  { ch: "і", c: "#2A9BD3" },
  { ch: "р", c: "#7B5BE0" },
  { ch: "Т", c: "#25A26B" },
  { ch: "о", c: "#E0487A" },
  { ch: "р", c: "#D89A00" },
];

export function Logo({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <ToyCube color="sun" letter="Т" letter2="Т" className={compact ? "h-9 w-9" : "h-10 w-10 lg:h-11 lg:w-11"} />
      <span
        className={`font-display font-extrabold leading-none tracking-tight ${compact ? "text-[1.6rem]" : "text-[1.75rem] lg:text-[1.9rem]"}`}
        style={{ fontFamily: "var(--font-display)" }}
        aria-hidden="true"
      >
        {LETTERS.map((l, i) => (
          <span
            key={i}
            className="inline-block"
            style={{
              color: light ? undefined : l.c,
              transform: `translateY(${i % 2 ? 1 : -1}px) rotate(${i % 2 ? 3 : -3}deg)`,
            }}
          >
            {l.ch}
          </span>
        ))}
      </span>
    </span>
  );
}
