"use client";

import { motion } from "motion/react";
import { hashRotation, type Birthday } from "@/lib/birthday";
import { steps } from "@/lib/motion";
import type { Dict, Locale } from "@/lib/i18n";
import { relationshipLabel } from "@/lib/relationships";
import { whatsappLink } from "@/lib/whatsapp";
import { PixelIcon } from "./PixelIcon";

type Props = {
  b: Birthday & { days: number; turns: number | null };
  t: Dict;
  monthShort: string;
  index: number;
  big?: boolean;
  locale: Locale;
  onOpen: () => void;
};

export function BirthdayCard({
  b,
  t,
  monthShort,
  index,
  big,
  locale,
  onOpen,
}: Props) {
  const rot = hashRotation(b.id);
  const when =
    b.days === 0 ? t.today : b.days === 1 ? t.tomorrow : t.inDays(b.days);
  const rel = relationshipLabel(b.relationship, locale);
  const age = b.turns
    ? b.days === 0
      ? t.turnsToday(b.turns)
      : t.turns(b.turns)
    : null;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24, rotate: rot - 6 }}
      animate={{ opacity: 1, y: 0, rotate: rot }}
      exit={{
        opacity: 0,
        scale: 0.6,
        transition: { duration: 0.2, ease: steps(3) },
      }}
      transition={{
        duration: 0.35,
        delay: Math.min(index, 12) * 0.05,
        ease: steps(5),
      }}
      whileHover={{
        y: -6,
        rotate: 0,
        transition: { duration: 0.15, ease: steps(3) },
      }}
    >
      <div
        className="sticker text-sticker-ink"
        style={{ background: `var(--${b.color})` }}
      >
        <button
          type="button"
          onClick={onOpen}
          className="flex w-full items-stretch text-left"
          aria-label={`${b.name}${rel ? `, ${rel}` : ""}, ${b.day} ${monthShort}, ${when}${age ? `, ${age}` : ""}`}
        >
          <span
            className={`flex shrink-0 flex-col items-center justify-center sticker-paper border-r-[3px] border-sticker-ink ${
              big ? "w-28 py-5" : "w-20 py-3"
            }`}
          >
            <span
              className={`font-bold leading-none tabular-nums ${big ? "text-5xl" : "text-3xl"}`}
            >
              {b.day}
            </span>
            <span className="mt-1 text-xs font-bold tracking-wider uppercase">
              {monthShort}
            </span>
          </span>
          <span
            className={`flex min-w-0 flex-1 flex-col justify-center gap-0.5 ${big ? "px-5 py-4" : "px-4 py-3"}`}
          >
            {rel && (
              <span className="truncate text-xs font-bold tracking-wide uppercase opacity-80">
                {rel}
              </span>
            )}
            <span
              className={`truncate font-bold ${big ? "text-3xl" : "text-xl"}`}
            >
              {b.name}
            </span>
            <span className="flex flex-wrap gap-x-2 text-sm font-medium">
              {!big && <span>{when}</span>}
              {!big && age && <span aria-hidden="true">·</span>}
              {age && <span>{age}</span>}
            </span>
          </span>
        </button>
        {b.days === 0 && b.whatsapp && (
          <a
            href={whatsappLink(b.whatsapp, t.congratsText(b.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 sticker-paper border-t-[3px] border-sticker-ink px-4 py-2.5 font-bold hover:!bg-sun"
          >
            <PixelIcon name="chat" size={20} />
            {t.sendCongrats}
          </a>
        )}
      </div>
    </motion.li>
  );
}
