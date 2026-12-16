"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n";
import { useTheme } from "@/lib/useTheme";
import { PixelIcon } from "./PixelIcon";

/**
 * Mostra um e-mail desenhado num canvas (não vira texto na página, o que
 * atrapalha robôs que coletam endereços) e um botão para copiá-lo.
 */
export function EmailCard({ t, encoded }: { t: Dict; encoded: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const draw = () => {
      const c = canvas.current;
      if (!c || cancelled) return;
      const email = atob(encoded);
      const css = getComputedStyle(c);
      const font = `700 18px ${css.getPropertyValue("--font-grotesk") || "system-ui"}, system-ui, sans-serif`;
      const ctx = c.getContext("2d")!;
      ctx.font = font;
      const w = Math.ceil(ctx.measureText(email).width) + 2;
      const h = 28;
      const dpr = window.devicePixelRatio || 1;
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      ctx.scale(dpr, dpr);
      ctx.font = font;
      ctx.fillStyle = css.color;
      ctx.textBaseline = "middle";
      ctx.fillText(email, 1, h / 2 + 1);
    };
    draw();
    document.fonts?.ready.then(draw);
    return () => {
      cancelled = true;
    };
  }, [encoded, theme]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(atob(encoded));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex items-stretch gap-3">
      <div className="px-box flex min-w-0 items-center overflow-hidden bg-paper px-3 py-2 text-ink">
        <canvas
          ref={canvas}
          role="img"
          aria-label="E-mail"
          className="max-w-full"
        />
      </div>
      <div className="relative flex">
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? t.copied : t.copyEmail}
          title={t.copyEmail}
          className="px-btn grid w-12 shrink-0 place-items-center bg-sun text-sticker-ink"
        >
          <PixelIcon name={copied ? "check" : "copy"} size={24} />
        </button>
        <span
          aria-live="polite"
          className={`pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 text-sm font-bold whitespace-nowrap text-ink transition-opacity ${
            copied ? "opacity-100" : "opacity-0"
          }`}
        >
          {copied ? t.copied : ""}
        </span>
      </div>
    </div>
  );
}
