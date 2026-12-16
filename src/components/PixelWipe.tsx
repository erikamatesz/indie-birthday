"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMemo } from "react";
import { steps } from "@/lib/motion";

const COLS = 10;
const ROWS = 8;
const COLORS = [
  "var(--pink)",
  "var(--sun)",
  "var(--mint)",
  "var(--sky)",
  "var(--grape)",
  "var(--peach)",
  "var(--lime)",
  "var(--teal)",
  "var(--orange)",
  "var(--bubblegum)",
  "var(--periwinkle)",
  "var(--sand)",
  "var(--lemon)",
  "var(--hotpink)",
  "var(--cobalt)",
  "var(--emerald)",
  "var(--violet)",
  "var(--cyan)",
];

/** Cobre a tela com blocos coloridos que somem em degraus. Troque `id` para tocar de novo. */
export function PixelWipe({ id }: { id: string }) {
  const reduce = useReducedMotion();
  const cells = useMemo(
    () =>
      Array.from({ length: COLS * ROWS }, (_, i) => ({
        i,
        color: COLORS[(i * 7 + id.length) % COLORS.length],
        delay: (((i * 37 + id.length * 13) % 23) / 23) * 0.45,
      })),
    [id],
  );
  if (reduce) return null;
  return (
    <div
      key={id}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 grid"
      style={{
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        gridTemplateRows: `repeat(${ROWS}, 1fr)`,
      }}
    >
      {cells.map((c) => (
        <motion.div
          key={c.i}
          initial={{ opacity: 1, scale: 1.02 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.25, delay: c.delay, ease: steps(3) }}
          style={{ background: c.color }}
        />
      ))}
    </div>
  );
}
