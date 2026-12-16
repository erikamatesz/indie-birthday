"use client";

import { useEffect, useRef } from "react";

const COLORS = [
  "#ff5d73",
  "#ffb627",
  "#3ddc97",
  "#4cc9f0",
  "#b794f6",
  "#ff9f80",
  "#b5e655",
  "#2ec4b6",
  "#ff8a3d",
  "#ff8fd0",
  "#8fa8ff",
  "#e9c46a",
  "#ffd60a",
  "#ff4fa3",
  "#4d96ff",
  "#1fcb6b",
  "#a77bff",
  "#00d1ff",
];
const SCALE = 5; // cada "pixel" do confete vale 5px na tela

export function fireConfetti(amount = 90) {
  window.dispatchEvent(new CustomEvent("confetti", { detail: amount }));
}

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  c: string;
  s: number;
  life: number;
};

export function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let parts: P[] = [];
    let raf = 0;
    let last = 0;

    const resize = () => {
      canvas.width = Math.ceil(window.innerWidth / SCALE);
      canvas.height = Math.ceil(window.innerHeight / SCALE);
    };
    resize();
    window.addEventListener("resize", resize);

    const tick = (t: number) => {
      // ~20 quadros por segundo, para o movimento parecer de sprite
      if (t - last > 50) {
        last = t;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        parts = parts.filter((p) => p.life > 0 && p.y < canvas.height + 4);
        for (const p of parts) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.35;
          p.vx *= 0.97;
          p.life--;
          ctx.fillStyle = p.c;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
        }
      }
      raf = parts.length ? requestAnimationFrame(tick) : 0;
      if (!raf) ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    const onFire = (e: Event) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const n = (e as CustomEvent<number>).detail ?? 90;
      const w = canvas.width;
      for (let i = 0; i < n; i++) {
        parts.push({
          x: w / 2 + (Math.random() - 0.5) * w * 0.5,
          y: canvas.height * 0.35,
          vx: (Math.random() - 0.5) * 7,
          vy: -Math.random() * 6 - 2,
          c: COLORS[i % COLORS.length],
          s: Math.random() > 0.7 ? 2 : 1,
          life: 60 + Math.random() * 30,
        });
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("confetti", onFire);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("confetti", onFire);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pixelated pointer-events-none fixed inset-0 z-50 h-full w-full"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
