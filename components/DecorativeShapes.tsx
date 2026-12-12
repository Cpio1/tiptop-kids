/**
 * Декоративные элементы «Мира фантазий»: векторные кубики, звёзды, облака,
 * волны, радуги и обёртка для иллюстраций из public/decorations/.
 * Все элементы скрыты от экранных дикторов (aria-hidden) и не перехватывают клики.
 */
import type { CSSProperties } from "react";
import { deco } from "@/lib/assets";

export type PaletteColor = "sun" | "sky" | "lilac" | "mint" | "tangerine" | "bubble";

export const PALETTE: Record<PaletteColor, { top: string; left: string; right: string; soft: string }> = {
  sun: { top: "#FFE9A6", left: "#FFD65A", right: "#F4B92E", soft: "#FFF1C4" },
  sky: { top: "#AEE3FB", left: "#65C7F7", right: "#34A4DC", soft: "#DCF2FD" },
  lilac: { top: "#DDD2FD", left: "#B7A0F8", right: "#9175EC", soft: "#EFE9FF" },
  mint: { top: "#C1F0DA", left: "#83DFB5", right: "#50C38F", soft: "#DDF7EA" },
  tangerine: { top: "#FFCCAE", left: "#FF9B64", right: "#F0773A", soft: "#FFE7D9" },
  bubble: { top: "#FFDCE7", left: "#FFB8CE", right: "#F48FAF", soft: "#FFEAF1" },
};

const INK = "#29334D";

type ShapeProps = { className?: string; style?: CSSProperties };

/** Изометрический игрушечный кубик с буквами на гранях */
export function ToyCube({
  color = "sun",
  letter,
  letter2,
  className,
  style,
}: ShapeProps & { color?: PaletteColor; letter?: string; letter2?: string }) {
  const c = PALETTE[color];
  return (
    <svg viewBox="0 0 100 110" className={className} style={style} aria-hidden="true" focusable="false">
      <polygon points="50,5 95,28 50,51 5,28" fill={c.top} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <polygon points="5,28 50,51 50,105 5,82" fill={c.left} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <polygon points="50,51 95,28 95,82 50,105" fill={c.right} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {letter && (
        <text
          transform="translate(27.5 73) skewY(27)"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="800"
          fontSize="30"
          fill="#fff"
          stroke={INK}
          strokeWidth="1.5"
          paintOrder="stroke"
        >
          {letter}
        </text>
      )}
      {letter2 && (
        <text
          transform="translate(72.5 73) skewY(-27)"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="800"
          fontSize="30"
          fill="#fff"
          stroke={INK}
          strokeWidth="1.5"
          paintOrder="stroke"
        >
          {letter2}
        </text>
      )}
    </svg>
  );
}

function starPoints(cx: number, cy: number, outer: number, inner: number, n = 5) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / n) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

const STAR = starPoints(50, 53, 44, 21);

/** Пухлая звёздочка */
export function Star({ color = "sun", className, style }: ShapeProps & { color?: PaletteColor }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true" focusable="false">
      <polygon points={STAR} fill={PALETTE[color].left} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <circle cx="40" cy="45" r="4" fill="#fff" opacity="0.8" />
    </svg>
  );
}

/** Маленькая искорка (4 луча) */
export function Sparkle({ color = "#fff", className, style }: ShapeProps & { color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M20 2 C22 14 26 18 38 20 C26 22 22 26 20 38 C18 26 14 22 2 20 C14 18 18 14 20 2 Z"
        fill={color}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Облако */
export function Cloud({ className, style, fill = "#fff" }: ShapeProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 160 90" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M38 82 C14 82 6 64 14 52 C20 42 32 40 40 43 C42 24 58 12 78 14 C96 16 106 28 108 38 C122 32 144 38 148 56 C152 74 138 82 124 82 Z"
        fill={fill}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Волнистый разделитель секций. Рисуется цветом текущей секции и «наплывает»
 * на предыдущую (placement="top") или на следующую (placement="bottom").
 */
export function Wave({
  fill,
  className = "",
  placement = "top",
  variant = 1,
}: {
  fill: string;
  className?: string;
  placement?: "top" | "bottom";
  variant?: 1 | 2 | 3;
}) {
  const paths = {
    1: "M0,48 C160,88 320,8 520,36 C720,64 860,12 1040,30 C1220,48 1330,22 1440,34 L1440,90 L0,90 Z",
    2: "M0,30 C120,10 260,70 440,58 C620,46 700,6 900,16 C1100,26 1220,74 1440,44 L1440,90 L0,90 Z",
    3: "M0,60 C200,20 300,20 480,46 C660,72 780,74 960,44 C1140,14 1300,30 1440,52 L1440,90 L0,90 Z",
  } as const;
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-0 h-[clamp(28px,5vw,70px)] w-full ${placement === "top" ? "top-0 -translate-y-[calc(100%-1px)]" : "bottom-0 translate-y-[calc(100%-1px)] rotate-180"} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[variant]} fill={fill} />
    </svg>
  );
}

/** Волнистая линия-«змейка» */
export function Squiggle({ color = INK, className, style }: ShapeProps & { color?: string }) {
  return (
    <svg viewBox="0 0 120 24" className={className} style={style} aria-hidden="true" focusable="false" fill="none">
      <path
        d="M4 12 C14 2 24 2 34 12 S54 22 64 12 S84 2 94 12 S110 20 116 12"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Радуга из концентрических дуг */
export function RainbowArc({ className, style }: ShapeProps) {
  const arcs = ["#FF9B64", "#FFD65A", "#83DFB5", "#65C7F7", "#B7A0F8"];
  return (
    <svg viewBox="0 0 200 110" className={className} style={style} aria-hidden="true" focusable="false" fill="none">
      {arcs.map((c, i) => {
        const r = 88 - i * 14;
        return (
          <path
            key={c}
            d={`M ${100 - r} 104 A ${r} ${r} 0 0 1 ${100 + r} 104`}
            stroke={c}
            strokeWidth="13"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

/** Декоративная арка */
export function Arch({ color = "lilac", className, style }: ShapeProps & { color?: PaletteColor }) {
  return (
    <svg viewBox="0 0 120 140" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M8 136 V64 A52 52 0 0 1 112 64 V136 H82 V66 A22 22 0 0 0 38 66 V136 Z"
        fill={PALETTE[color].left}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Треугольник-флажок */
export function Triangle({ color = "tangerine", className, style }: ShapeProps & { color?: PaletteColor }) {
  return (
    <svg viewBox="0 0 60 56" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M30 4 L56 52 H4 Z" fill={PALETTE[color].left} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

/** Кружок с обводкой */
export function Dot({ color = "sky", className, style }: ShapeProps & { color?: PaletteColor }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="16" fill={PALETTE[color].left} stroke={INK} strokeWidth="3.5" />
    </svg>
  );
}

/** Кольцо */
export function Ring({ color = "lilac", className, style }: ShapeProps & { color?: PaletteColor }) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} aria-hidden="true" focusable="false" fill="none">
      <circle cx="30" cy="30" r="22" stroke={PALETTE[color].left} strokeWidth="10" />
      <circle cx="30" cy="30" r="27" stroke={INK} strokeWidth="2.5" />
      <circle cx="30" cy="30" r="17" stroke={INK} strokeWidth="2.5" />
    </svg>
  );
}

/** Органическое пятно для фона */
export function Blob({ fill, className, style }: ShapeProps & { fill: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M44.7,-58.6C57.2,-50.7,66.1,-36.5,70.6,-21C75.1,-5.5,75.3,11.3,68.8,24.8C62.3,38.3,49.1,48.4,34.9,56.6C20.7,64.8,5.5,71.1,-10.5,71.7C-26.5,72.3,-43.3,67.2,-54.8,56.1C-66.3,45,-72.5,27.9,-73.4,11C-74.3,-5.9,-69.9,-22.6,-60.3,-35.4C-50.7,-48.2,-35.9,-57.1,-21.1,-63.9C-6.3,-70.7,8.5,-75.4,22.5,-72.2C36.5,-69,32.2,-66.5,44.7,-58.6Z"
        transform="translate(100 100)"
        fill={fill}
      />
    </svg>
  );
}

/**
 * Иллюстрация из public/decorations/ (Fluent Emoji, лицензия MIT).
 * float — медленное покачивание (отключается на телефонах и при prefers-reduced-motion).
 */
export function Deco({
  name,
  size = 64,
  className = "",
  rotate = 0,
  float,
  delay = 0,
  eager = false,
}: {
  name: string;
  size?: number;
  className?: string;
  rotate?: number;
  float?: "slow" | "alt";
  delay?: number;
  eager?: boolean;
}) {
  const floatClass = float === "slow" ? "deco-float" : float === "alt" ? "deco-float-alt" : "";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={deco(name)}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`pointer-events-none select-none ${floatClass} ${className}`}
      style={{ "--r": `${rotate}deg`, "--delay": `${delay}s`, rotate: float ? undefined : `${rotate}deg` } as CSSProperties}
    />
  );
}
