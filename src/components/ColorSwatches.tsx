"use client";

import { colorKeys, type ColorKey } from "@/lib/birthday";
import type { Dict } from "@/lib/i18n";

/** Amostras de cor em pixel; usadas nos cards e no bolinho do usuário. */
export function ColorSwatches({
  t,
  name,
  value,
  onChange,
}: {
  t: Dict;
  name: string;
  value: ColorKey;
  onChange: (c: ColorKey) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {colorKeys.map((c) => (
        <label key={c} className="cursor-pointer" title={t.colors[c]}>
          <input
            type="radio"
            name={name}
            value={c}
            checked={value === c}
            onChange={() => onChange(c)}
            className="peer sr-only"
          />
          <span className="sr-only">{t.colors[c]}</span>
          <span
            aria-hidden="true"
            className="block size-10 border-[3px] border-line transition-transform peer-checked:-translate-y-1 peer-checked:shadow-[4px_4px_0_0_var(--shadow)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-dashed peer-focus-visible:outline-pink"
            style={{ background: `var(--${c})` }}
          />
        </label>
      ))}
    </div>
  );
}
