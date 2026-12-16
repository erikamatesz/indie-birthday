"use client";

import { useEffect, useRef, useState } from "react";
import { intlTag, localeNames, locales, type Locale } from "@/lib/i18n";
import { PixelIcon } from "./PixelIcon";

/** Menu de idioma: botão com o idioma atual e uma lista com o nome de cada idioma escrito nele mesmo. */
export function LangSwitch({ locale, onChange }: { locale: Locale; onChange: (l: Locale) => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    items.current[locales.indexOf(locale)]?.focus();
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, locale]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open) return;
    const i = items.current.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "Escape") {
      e.nativeEvent.stopPropagation();
      setOpen(false);
      root.current?.querySelector<HTMLButtonElement>("button")?.focus();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const n = locales.length;
      items.current[(i + (e.key === "ArrowDown" ? 1 : n - 1)) % n]?.focus();
    } else if (e.key === "Tab") setOpen(false);
  }

  return (
    <div ref={root} className="relative" onKeyDown={onKeyDown}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Idioma / Language: ${localeNames[locale]}`}
        onClick={() => setOpen((o) => !o)}
        className="px-btn flex items-center gap-2 bg-surface px-2.5 py-1.5 text-sm font-bold text-ink"
      >
        <PixelIcon name="globe" size={20} />
        <span className="uppercase">{locale}</span>
        <svg viewBox="0 0 5 3" width={10} height={6} className={`pixelated transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true">
          <path d="M0 0h5v1H4v1H3v1H2V2H1V1H0z" fill="currentColor" />
        </svg>
      </button>

      {open && (
        <div role="menu" aria-label="Idioma / Language" className="px-box absolute top-[calc(100%+8px)] right-0 z-30 flex w-48 flex-col bg-surface py-1">
          {locales.map((l, i) => (
            <button
              key={l}
              ref={(el) => {
                items.current[i] = el;
              }}
              type="button"
              role="menuitemradio"
              aria-checked={l === locale}
              lang={intlTag[l]}
              onClick={() => {
                onChange(l);
                setOpen(false);
              }}
              className={`flex items-center gap-3 px-3 py-2 text-left outline-none hover:bg-sun hover:text-sticker-ink focus-visible:bg-sun focus-visible:text-sticker-ink ${
                l === locale ? "font-bold" : ""
              }`}
            >
              <span className={`w-8 shrink-0 border-2 border-current text-center text-[0.7rem] font-bold uppercase ${l === locale ? "bg-ink text-paper" : ""}`}>
                {l}
              </span>
              <span className="flex-1">{localeNames[l]}</span>
              {l === locale && <span aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
