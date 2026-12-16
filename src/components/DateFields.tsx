"use client";

import { daysInMonth } from "@/lib/birthday";
import type { Dict } from "@/lib/i18n";

export type DateValue = { day: number; month: number; year: number | null };

type Props = {
  t: Dict;
  value: DateValue;
  onChange: (v: DateValue) => void;
  monthNames: string[];
};

const field = "px-box w-full bg-surface px-3 py-2 text-lg text-ink";

export function DateFields({ t, value, onChange, monthNames }: Props) {
  const maxDay = daysInMonth(value.month, value.year);
  return (
    <div className="grid grid-cols-[4.5rem_1fr_6.5rem] gap-3">
      <label className="flex flex-col gap-1">
        <span className="text-sm font-bold">{t.day}</span>
        <select
          value={value.day}
          onChange={(e) => onChange({ ...value, day: +e.target.value })}
          className={field}
        >
          {Array.from({ length: 31 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n} disabled={n > maxDay}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <label className="flex min-w-0 flex-col gap-1">
        <span className="text-sm font-bold">{t.month}</span>
        <select
          value={value.month}
          onChange={(e) => onChange({ ...value, month: +e.target.value })}
          className={field}
        >
          {monthNames.map((m, i) => (
            <option key={m} value={i + 1}>
              {m}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm font-bold">{t.year}</span>
        <input
          type="number"
          inputMode="numeric"
          min={1900}
          max={new Date().getFullYear()}
          value={value.year ?? ""}
          placeholder={t.yearPlaceholder}
          aria-label={`${t.year} (${t.yearPlaceholder})`}
          onChange={(e) =>
            onChange({
              ...value,
              year: e.target.value ? +e.target.value : null,
            })
          }
          className={`${field} placeholder:text-sm placeholder:text-ink-soft/70`}
        />
      </label>
    </div>
  );
}

export const isValidDate = (v: DateValue) =>
  v.day <= daysInMonth(v.month, v.year);
