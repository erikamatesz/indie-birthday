"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { daysInMonth, type Birthday } from "@/lib/birthday";
import type { Dict, Locale } from "@/lib/i18n";
import { relationshipLabel } from "@/lib/relationships";
import { formatFullDate, monthNames, weekdayInitials } from "@/lib/dates";
import { PixelCake } from "./PixelCake";
import type { DateValue } from "./DateFields";

type Props = {
  t: Dict;
  locale: Locale;
  list: Birthday[];
  mine: DateValue | null;
  onClose: () => void;
};

type Entry = {
  key: string;
  name: string;
  day: number;
  color: string;
  age: number | null;
  rel: string | null;
  gifts: string | null;
  me?: boolean;
};

const MONTH_TINTS = ["pink", "sun", "mint", "sky", "grape", "peach"];
const SHEET_PX = 794; // 210mm a 96dpi

/** Dia em que o aniversário cai naquele ano (29/02 vira 28/02 em ano não bissexto). */
const dayIn = (day: number, month: number, year: number) =>
  Math.min(day, daysInMonth(month, year));

export function PrintCalendar({ t, locale, list, mine, onClose }: Props) {
  const now = new Date();
  const [year, setYear] = useState(
    now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear(),
  );
  const [blocked, setBlocked] = useState(false);
  const [detailed, setDetailed] = useState(true);
  const [zoom, setZoom] = useState(1);
  const wrapRef = useRef<HTMLDivElement>(null);
  // A demo publicada roda num quadro que bloqueia a impressão sem avisar.
  const isDemo = Boolean(
    (window as unknown as { __INDIE_DEMO__?: boolean }).__INDIE_DEMO__,
  );

  // As folhas A4 encolhem para caber na tela; na impressão voltam ao tamanho real.
  useLayoutEffect(() => {
    const el = wrapRef.current!;
    const fit = () =>
      setZoom(Math.min(1, (el.clientWidth - 32) / (SHEET_PX + 8)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const months = useMemo(() => monthNames(locale).map((m) => m.long), [locale]);

  const weekdays = useMemo(() => weekdayInitials(locale), [locale]);

  // Aniversários agrupados por mês, já com a idade daquele ano.
  const byMonth = useMemo(() => {
    const groups: Entry[][] = Array.from({ length: 12 }, () => []);
    for (const b of list) {
      const age = b.year && year - b.year > 0 ? year - b.year : null;
      groups[b.month - 1].push({
        key: b.id,
        name: b.name,
        day: dayIn(b.day, b.month, year),
        color: b.color,
        age,
        rel: relationshipLabel(b.relationship, locale),
        gifts: b.gifts,
      });
    }
    if (mine) {
      const age = mine.year && year - mine.year > 0 ? year - mine.year : null;
      groups[mine.month - 1].push({
        key: "me",
        name: t.printYou,
        day: dayIn(mine.day, mine.month, year),
        color: "ink",
        age,
        rel: null,
        gifts: null,
        me: true,
      });
    }
    groups.forEach((g) =>
      g.sort(
        (a, b) =>
          a.day - b.day ||
          Number(b.me ?? 0) - Number(a.me ?? 0) ||
          a.name.localeCompare(b.name),
      ),
    );
    return groups;
  }, [list, mine, year, locale, t.printYou]);

  const printedOn = formatFullDate(locale, now);

  function print() {
    try {
      window.print();
    } catch {
      setBlocked(true);
    }
  }

  return createPortal(
    <div
      className="print-root fixed inset-0 z-50 overflow-auto bg-[#0c0918]"
      role="dialog"
      aria-modal="true"
      aria-label={t.printSub}
    >
      <div className="print-toolbar sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b-[3px] border-[#fff4e0] bg-[#1b1530] px-4 py-3 text-[#fff4e0] sm:px-6">
        <p className="mr-auto font-pixel text-3xl leading-none">
          {t.printOpen}
        </p>
        <div
          role="radiogroup"
          aria-label={t.printWhat}
          className="flex text-sm font-bold"
        >
          {[
            { on: false, label: t.printSimple },
            { on: true, label: t.printDetailed },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              role="radio"
              aria-checked={detailed === o.on}
              title={o.on ? t.printDetailedHint : undefined}
              onClick={() => setDetailed(o.on)}
              className={`-ml-[3px] border-[3px] border-[#fff4e0] px-3 py-2 first:ml-0 ${
                detailed === o.on
                  ? "bg-[#fff4e0] text-[#2b2340]"
                  : "bg-[#241c3d] hover:bg-[#2f2550]"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm font-bold">
          <span className="sr-only sm:not-sr-only">{t.printYearLabel}</span>
          <select
            value={year}
            onChange={(e) => setYear(+e.target.value)}
            className="border-[3px] border-[#fff4e0] bg-[#241c3d] px-2 py-1.5 text-base"
          >
            {[now.getFullYear(), now.getFullYear() + 1].map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={print}
          className="border-[3px] border-[#fff4e0] bg-[#ffb627] px-4 py-2 font-bold text-[#2b2340] shadow-[4px_4px_0_0_#0c0918] active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          {t.printButton}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="border-[3px] border-[#fff4e0] px-3 py-2 font-bold"
        >
          {t.close}
        </button>
        <p className="w-full text-xs text-[#c9bfdc]">
          {blocked || isDemo ? t.printBlocked : t.printHint}
        </p>
      </div>

      <div ref={wrapRef} className="w-full">
        <div
          className="print-pages mx-auto flex w-fit flex-col gap-8 px-4 py-8"
          style={{ zoom }}
        >
          {/* Folha 1: o ano inteiro */}
          <section className="sheet sheet-fixed flex flex-col">
            <header className="flex items-end justify-between gap-6 border-b-[1.2mm] border-[#2b2340] pb-[4mm]">
              <div>
                <p className="text-[9pt] font-bold tracking-wide text-[#5d5374]">
                  Indie Birthday · {t.printSub}
                </p>
                <h1 className="pc-title mt-[1mm] text-[46pt]">
                  {t.printHeading(year)}
                </h1>
                <p className="mt-[1mm] text-[10pt] font-medium">
                  {t.printPeople(list.length)}
                </p>
              </div>
              <PixelCake size={118} color="pink" />
            </header>

            <div className="mt-[6mm] grid flex-1 grid-cols-3 gap-x-[6mm] gap-y-[5mm]">
              {months.map((name, m) => {
                const first = new Date(year, m, 1).getDay();
                const total = daysInMonth(m + 1, year);
                const marks = new Map<number, Entry[]>();
                byMonth[m].forEach((e) =>
                  marks.set(e.day, [...(marks.get(e.day) ?? []), e]),
                );
                const tint = MONTH_TINTS[m % MONTH_TINTS.length];
                return (
                  <div key={m} className="pc-month flex flex-col">
                    <div
                      className="flex items-center justify-between border-[0.5mm] border-[#2b2340] px-[2mm] py-[0.6mm]"
                      style={{ background: `var(--${tint})` }}
                    >
                      <span className="pc-title text-[15pt] capitalize">
                        {name}
                      </span>
                      {byMonth[m].length > 0 && (
                        <span className="text-[8pt] font-bold">
                          {byMonth[m].length}
                        </span>
                      )}
                    </div>
                    <div className="mt-[1.2mm] grid grid-cols-7 text-center text-[7pt] font-bold text-[#5d5374] uppercase">
                      {weekdays.map((w, i) => (
                        <span key={i}>{w}</span>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-[0.5mm]">
                      {Array.from({ length: first }, (_, i) => (
                        <span key={`e${i}`} className="pc-cell" />
                      ))}
                      {Array.from({ length: total }, (_, i) => {
                        const d = i + 1;
                        const hits = marks.get(d);
                        const me = hits?.some((h) => h.me);
                        const color = hits?.find((h) => !h.me)?.color;
                        return (
                          <span
                            key={d}
                            className={`pc-cell ${hits ? "font-bold" : ""}`}
                            style={
                              me
                                ? { background: "#2b2340", color: "#fff" }
                                : color
                                  ? {
                                      background: `var(--${color})`,
                                      outline: "0.35mm solid #2b2340",
                                    }
                                  : undefined
                            }
                            title={hits?.map((h) => h.name).join(", ")}
                          >
                            {d}
                            {hits && hits.length > 1 && (
                              <span className="absolute -top-[1mm] -right-[0.8mm] grid size-[3.2mm] place-items-center bg-[#2b2340] text-[5.5pt] leading-none text-white">
                                {hits.length}
                              </span>
                            )}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <footer className="mt-[4mm] flex items-center justify-between border-t-[0.5mm] border-[#2b2340] pt-[2.5mm] text-[8pt] font-medium text-[#5d5374]">
              <span className="flex items-center gap-[4mm]">
                <span className="flex items-center gap-[1.5mm]">
                  <span className="inline-block size-[3mm] bg-[#ff5d73] outline outline-[0.35mm] outline-[#2b2340]" />
                  {t.printLegendBirthday}
                </span>
                {mine && (
                  <span className="flex items-center gap-[1.5mm]">
                    <span className="inline-block size-[3mm] bg-[#2b2340]" />
                    {t.printLegendYou}
                  </span>
                )}
              </span>
              <span>{t.printedOn(printedOn)}</span>
            </footer>
          </section>

          {/* Folha 2 em diante: mês a mês */}
          <section className="sheet min-h-[297mm] print:min-h-0">
            <header className="flex items-end justify-between border-b-[1.2mm] border-[#2b2340] pb-[3mm]">
              <h2 className="pc-title text-[30pt]">{t.printMonthByMonth}</h2>
              <span className="pc-title text-[30pt] text-[#ff5d73]">
                {year}
              </span>
            </header>

            <div
              className={`mt-[6mm] ${detailed ? "columns-2 gap-[9mm]" : "columns-3 gap-[7mm]"}`}
            >
              {months.map((name, m) => {
                const tint = MONTH_TINTS[m % MONTH_TINTS.length];
                const entries = byMonth[m];
                return (
                  <div key={m} className="pc-month mb-[6mm]">
                    <div className="flex items-baseline gap-[2mm] border-b-[0.5mm] border-[#2b2340] pb-[1mm]">
                      <span
                        className="inline-block size-[3.4mm] self-center border-[0.4mm] border-[#2b2340]"
                        style={{ background: `var(--${tint})` }}
                      />
                      <span className="pc-title text-[17pt] capitalize">
                        {name}
                      </span>
                      <span className="ml-auto text-[7.5pt] font-bold text-[#5d5374]">
                        {entries.length > 0 ? t.printCount(entries.length) : ""}
                      </span>
                    </div>
                    {entries.length === 0 ? (
                      <p
                        className="pc-dots mt-[1.5mm] h-[5mm]"
                        aria-label={t.printEmptyMonth}
                      />
                    ) : (
                      <ul>
                        {entries.map((e) => (
                          <li
                            key={e.key}
                            className={`grid items-start border-b-[0.25mm] border-dashed border-[#c9bfdc] ${
                              detailed
                                ? "grid-cols-[9mm_1fr_auto] gap-x-[2mm] py-[1.6mm]"
                                : "grid-cols-[7.5mm_1fr] items-center gap-x-[2mm] py-[1.1mm]"
                            }`}
                          >
                            <span
                              className={`grid place-items-center border-[0.4mm] border-[#2b2340] font-bold tabular-nums ${
                                detailed
                                  ? "h-[7mm] text-[10.5pt]"
                                  : "h-[5.8mm] text-[9.5pt]"
                              }`}
                              style={
                                e.me
                                  ? { background: "#2b2340", color: "#fff" }
                                  : { background: `var(--${e.color})` }
                              }
                            >
                              {e.day}
                            </span>
                            <span className="min-w-0">
                              <span
                                className={`block leading-tight font-bold ${detailed ? "text-[10.5pt]" : "text-[10pt]"}`}
                              >
                                {e.name}
                              </span>
                              {detailed && e.rel && (
                                <span className="block text-[7pt] font-bold tracking-wide text-[#5d5374] uppercase">
                                  {e.rel}
                                </span>
                              )}
                              {detailed && e.gifts && (
                                <span className="mt-[0.5mm] block text-[8pt] leading-snug text-[#5d5374]">
                                  {e.gifts.replace(/\s*\n\s*/g, " · ")}
                                </span>
                              )}
                            </span>
                            {detailed && (
                              <span className="pt-[0.6mm] text-[8.5pt] font-bold whitespace-nowrap">
                                {e.age ? t.turns(e.age) : ""}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>,
    document.body,
  );
}
