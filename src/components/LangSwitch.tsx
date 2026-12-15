"use client";

import { locales, type Locale } from "@/lib/i18n";

export function LangSwitch({ locale, onChange }: { locale: Locale; onChange: (l: Locale) => void }) {
  return (
    <div role="group" aria-label="Idioma / Language" className="flex font-pixel text-sm">
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={l === locale}
          onClick={() => onChange(l)}
          className={`-ml-[3px] border-[3px] border-line px-2 py-1 uppercase first:ml-0 ${
            l === locale ? "bg-ink text-paper" : "bg-surface text-ink hover:bg-sun hover:text-sticker-ink"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
