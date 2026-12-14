"use client";

import { useRef, type KeyboardEvent } from "react";
import type { LucideIcon } from "lucide-react";

export type ParentsTab<T extends string> = {
  id: T;
  label: string;
  icon: LucideIcon;
  /** Насыщенный цвет активной вкладки и светлый — неактивной */
  active: string;
  idle: string;
};

/** Три переключателя памяток (role="tablist", стрелки ← → на клавиатуре) */
export function ParentsTabs<T extends string>({
  tabs,
  value,
  onChange,
  label,
  baseId,
}: {
  tabs: ParentsTab<T>[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  baseId: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className="grid grid-cols-3 gap-2 py-1 sm:gap-3 lg:flex lg:justify-center"
    >
      {tabs.map(({ id, label: text, icon: Icon, active, idle }, i) => {
        const selected = id === value;
        return (
          <button
            key={id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${id}`}
            aria-selected={selected}
            aria-controls={`${baseId}-panel-${id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-2xl border-2 border-ink px-1.5 py-2 text-center font-display text-[0.8rem] leading-tight font-bold sm:flex-row sm:gap-2 sm:rounded-full sm:py-1 sm:text-[0.95rem] lg:py-0 lg:whitespace-nowrap transition-[transform,background-color,box-shadow] duration-200 ease-[var(--ease-soft)] active:scale-95 sm:px-3 lg:px-5 lg:text-base short:min-h-10 ${
              selected
                ? `${active} -translate-y-0.5 shadow-[0_4px_0_0_var(--color-ink)]`
                : `${idle} text-ink-soft shadow-[0_2px_0_0_var(--color-ink)] hover:-translate-y-0.5 hover:text-ink`
            }`}
          >
            <span
              aria-hidden="true"
              className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink transition-colors sm:h-7 sm:w-7 duration-200 ${selected ? "bg-white" : "bg-white/70"}`}
            >
              <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.5} />
            </span>
            {text}
          </button>
        );
      })}
    </div>
  );
}
