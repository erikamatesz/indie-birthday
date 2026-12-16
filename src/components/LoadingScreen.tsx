"use client";

import { motion } from "motion/react";
import { PixelCake } from "./PixelCake";
import { steps } from "@/lib/motion";

export function LoadingScreen({ label }: { label: string }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-8 p-6">
      <PixelCake size={120} />
      <p className="font-pixel text-4xl tracking-wide sm:text-5xl">
        INDIE BIRTHDAY
      </p>
      <div className="w-56">
        <div
          className="px-box flex h-7 gap-[3px] bg-surface p-[3px]"
          role="progressbar"
          aria-label={label}
        >
          {Array.from({ length: 10 }, (_, i) => (
            <motion.span
              key={i}
              className="h-full flex-1"
              style={{
                background: [
                  "var(--pink)",
                  "var(--sun)",
                  "var(--mint)",
                  "var(--sky)",
                  "var(--grape)",
                ][i % 5],
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.09, duration: 0.05, ease: steps(1) }}
            />
          ))}
        </div>
        <p className="mt-3 text-sm font-bold">
          {label}
          <span className="blink">_</span>
        </p>
      </div>
    </div>
  );
}
