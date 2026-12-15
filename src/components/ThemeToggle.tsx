"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const read = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function ThemeToggle({ label }: { label: string }) {
  const theme = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => "dark",
  );

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    if (next === "light") document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    listeners.forEach((cb) => cb());
  };

  // Sol e lua desenhados em pixels
  const sun = ["...x...", ".x...x.", "..xxx..", "x.xxx.x", "..xxx..", ".x...x.", "...x..."];
  const moon = ["..xxx..", ".xx....", "xx.....", "xx.....", "xx.....", ".xx....", "..xxx.."];
  const map = theme === "dark" ? sun : moon;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid size-9 place-items-center border-[3px] border-line bg-surface hover:bg-sun"
    >
      <svg viewBox="0 0 7 7" width={16} height={16} className="pixelated" aria-hidden="true">
        {map.flatMap((row, y) =>
          [...row].map((c, x) => (c === "x" ? <rect key={`${x}${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null)),
        )}
      </svg>
    </button>
  );
}
