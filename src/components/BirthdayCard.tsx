"use client";

import { motion } from "motion/react";
import { hashRotation, type Birthday } from "@/lib/birthday";
import { steps } from "@/lib/motion";
import type { Dict } from "@/lib/i18n";

type Props = {
  b: Birthday & { days: number; turns: number | null };
  t: Dict;
  monthShort: string;
  index: number;
  onOpen: () => void;
};

export function BirthdayCard({ b, t, monthShort, index, onOpen }: Props) {
  const rot = hashRotation(b.id);
  const when = b.days === 0 ? t.today : b.days === 1 ? t.tomorrow : t.inDays(b.days);
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24, rotate: rot - 6 }}
      animate={{ opacity: 1, y: 0, rotate: rot }}
      exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.2, ease: steps(3) } }}
      transition={{ duration: 0.35, delay: Math.min(index, 12) * 0.05, ease: steps(5) }}
      whileHover={{ y: -6, rotate: 0, transition: { duration: 0.15, ease: steps(3) } }}
    >
      <button
        type="button"
        onClick={onOpen}
        className="px-box flex w-full items-stretch gap-0 text-left text-sticker-ink"
        style={{ background: `var(--${b.color})` }}
        aria-label={`${b.name}, ${b.day} ${monthShort}, ${when}`}
      >
        <span className="flex w-20 shrink-0 flex-col items-center justify-center border-r-[3px] border-sticker-ink bg-[#fff4e0] py-3">
          <span className="font-pixel text-4xl leading-none">{b.day}</span>
          <span className="font-pixel text-sm uppercase">{monthShort}</span>
        </span>
        <span className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-4 py-3">
          <span className="truncate text-xl font-bold">{b.name}</span>
          <span className="flex flex-wrap gap-x-3 font-pixel text-sm">
            <span className={b.days === 0 ? "blink" : undefined}>{when}</span>
            {b.turns && <span>· {t.turns(b.turns)}</span>}
          </span>
        </span>
      </button>
    </motion.li>
  );
}
