"use client";

import { useEffect, useRef } from "react";
import type { Birthday } from "@/lib/birthday";
import type { Dict, Locale } from "@/lib/i18n";
import { relationshipLabel } from "@/lib/relationships";
import { formatDayMonth } from "@/lib/dates";
import { formatWhatsapp, whatsappLink } from "@/lib/whatsapp";
import { Modal } from "./Modal";

type Props = {
  t: Dict;
  locale: Locale;
  b: Birthday & { days: number; turns: number | null };
  onEdit: () => void;
  onClose: () => void;
};

const BUBBLE = [
  ".xxxxx.",
  "xxxxxxx",
  "xx.x.xx",
  "xxxxxxx",
  ".xxxxx.",
  ".xx....",
  "x......",
];

/** Ficha da pessoa: o que abre ao clicar num cartão. */
export function BirthdayDetail({ t, locale, b, onEdit, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => closeRef.current?.focus(), []);

  const date = formatDayMonth(locale, b.day, b.month);
  const when =
    b.days === 0 ? t.today : b.days === 1 ? t.tomorrow : t.inDays(b.days);
  const age = b.turns
    ? b.days === 0
      ? t.turnsToday(b.turns)
      : t.turns(b.turns)
    : null;
  const rel = relationshipLabel(b.relationship, locale);
  const hasDetails = rel || b.gifts || b.whatsapp;

  return (
    <Modal onClose={onClose} labelledBy="detail-title">
      <div className="flex flex-col gap-5">
        <div
          className="sticker-tone -mx-5 -mt-5 border-b-[3px] border-line px-5 pt-5 pb-4 text-sticker-ink sm:-mx-6 sm:-mt-6 sm:px-6"
          style={{ background: `var(--${b.color})` }}
        >
          {rel && (
            <span className="mb-2 inline-block sticker-paper border-2 border-sticker-ink px-2 py-0.5 text-xs font-bold tracking-wide uppercase">
              {rel}
            </span>
          )}
          <h2
            id="detail-title"
            className="font-pixel text-5xl leading-none break-words"
          >
            {b.name}
          </h2>
          <p className="mt-2 font-medium">
            {date} ·{" "}
            <span className={b.days === 0 ? "font-bold" : undefined}>
              {when}
            </span>
            {age && ` · ${age}`}
          </p>
        </div>

        {b.gifts && (
          <section>
            <h3 className="font-pixel text-2xl leading-none">{t.gifts}</h3>
            <p className="mt-2 whitespace-pre-wrap break-words">{b.gifts}</p>
          </section>
        )}

        {b.whatsapp && (
          <a
            href={whatsappLink(
              b.whatsapp,
              b.days === 0 ? t.congratsText(b.name) : undefined,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="px-btn flex items-center gap-3 bg-mint px-4 py-3 text-sticker-ink"
          >
            <svg
              viewBox="0 0 7 7"
              width={22}
              height={22}
              className="pixelated shrink-0"
              aria-hidden="true"
            >
              {BUBBLE.flatMap((row, y) =>
                [...row].map((c, x) =>
                  c === "x" ? (
                    <rect
                      key={`${x}${y}`}
                      x={x}
                      y={y}
                      width={1}
                      height={1}
                      fill="currentColor"
                    />
                  ) : null,
                ),
              )}
            </svg>
            <span className="flex flex-col leading-tight">
              <span className="text-lg font-bold">
                {b.days === 0 ? t.sendCongrats : t.sendMessage}
              </span>
              <span className="text-sm">{formatWhatsapp(b.whatsapp)}</span>
            </span>
          </a>
        )}

        {!hasDetails && <p className="text-ink-soft">{t.noDetails}</p>}

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onEdit}
            className="px-btn bg-sun px-5 py-2 text-lg font-bold text-sticker-ink"
          >
            {t.edit}
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="px-btn bg-surface px-4 py-2 text-lg font-bold text-ink"
          >
            {t.close}
          </button>
        </div>
      </div>
    </Modal>
  );
}
