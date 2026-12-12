import type { ReactNode } from "react";
import { Star, type PaletteColor } from "./DecorativeShapes";

const BG: Record<PaletteColor, string> = {
  sun: "bg-sun",
  sky: "bg-sky",
  lilac: "bg-lilac",
  mint: "bg-mint",
  tangerine: "bg-tangerine",
  bubble: "bg-bubble",
};

/** Заголовок секции: «бейдж» + крупный заголовок */
export function SectionHeading({
  id,
  eyebrow,
  title,
  color = "sun",
  align = "left",
  children,
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  color?: PaletteColor;
  align?: "left" | "center";
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} ${className}`} data-reveal>
      <p className="eyebrow">
        <span aria-hidden="true" className={`grid h-6 w-6 place-items-center rounded-full ${BG[color]}`}>
          <Star color="sun" className="h-4 w-4" />
        </span>
        {eyebrow}
      </p>
      <h2 id={id} className="section-title mt-3 short:mt-2">
        {title}
      </h2>
      {children}
    </div>
  );
}
