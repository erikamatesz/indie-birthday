"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { colorKeys, daysInMonth, type Birthday, type ColorKey } from "@/lib/birthday";
import { steps } from "@/lib/motion";
import type { Dict } from "@/lib/i18n";
import { useTypewriter } from "./useTypewriter";

export type Draft = Omit<Birthday, "id"> & { id?: string };

type Props = {
  t: Dict;
  initial: Draft;
  monthNames: string[];
  onSave: (d: Draft) => Promise<boolean>;
  onDelete?: () => Promise<boolean>;
  onClose: () => void;
};

export function BirthdayDialog({ t, initial, monthNames, onSave, onDelete, onClose }: Props) {
  const [d, setD] = useState<Draft>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const title = useTypewriter(initial.id ? t.editTitle : t.newTitle);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const maxDay = daysInMonth(d.month, d.year);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (d.day > maxDay) return setError(t.invalidDate);
    setBusy(true);
    setError("");
    const ok = await onSave({ ...d, name: d.name.trim() });
    setBusy(false);
    if (!ok) setError(t.errorGeneric);
  }

  async function remove() {
    if (!confirm) return setConfirm(true);
    setBusy(true);
    const ok = await onDelete!();
    setBusy(false);
    if (!ok) setError(t.errorGeneric);
  }

  const field = "px-box w-full bg-surface px-3 py-2 text-lg text-ink";

  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-end justify-center bg-[#2b2340]/60 p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15, ease: steps(2) }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.form
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        onSubmit={submit}
        initial={{ y: 80, scale: 0.9 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 80, scale: 0.9 }}
        transition={{ duration: 0.25, ease: steps(4) }}
        className="px-box flex max-h-[92dvh] w-full max-w-md flex-col gap-4 overflow-y-auto bg-paper p-5 sm:p-6"
      >
        <h2 id="dialog-title" className="min-h-8 font-pixel text-2xl" aria-label={initial.id ? t.editTitle : t.newTitle}>
          {title}
          <span className="blink" aria-hidden="true">
            _
          </span>
        </h2>

        <label className="flex flex-col gap-1">
          <span className="font-pixel">{t.name}</span>
          <input
            ref={nameRef}
            required
            maxLength={60}
            value={d.name}
            onChange={(e) => setD({ ...d, name: e.target.value })}
            className={field}
          />
        </label>

        <div className="grid grid-cols-[5rem_1fr] gap-3">
          <label className="flex flex-col gap-1">
            <span className="font-pixel">{t.day}</span>
            <select value={d.day} onChange={(e) => setD({ ...d, day: +e.target.value })} className={field}>
              {Array.from({ length: 31 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n} disabled={n > maxDay}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-pixel">{t.month}</span>
            <select value={d.month} onChange={(e) => setD({ ...d, month: +e.target.value })} className={field}>
              {monthNames.map((m, i) => (
                <option key={m} value={i + 1}>
                  {m}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-pixel">{t.year}</span>
          <input
            type="number"
            inputMode="numeric"
            min={1900}
            max={new Date().getFullYear()}
            value={d.year ?? ""}
            onChange={(e) => setD({ ...d, year: e.target.value ? +e.target.value : null })}
            className={field}
          />
        </label>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1 font-pixel">{t.color}</legend>
          <div className="flex flex-wrap gap-3">
            {colorKeys.map((c: ColorKey) => (
              <label key={c} className="cursor-pointer" title={t.colors[c]}>
                <input
                  type="radio"
                  name="color"
                  value={c}
                  checked={d.color === c}
                  onChange={() => setD({ ...d, color: c })}
                  className="peer sr-only"
                />
                <span className="sr-only">{t.colors[c]}</span>
                <span
                  aria-hidden="true"
                  className="block size-10 border-[3px] border-line transition-transform peer-checked:-translate-y-1 peer-checked:shadow-[4px_4px_0_0_var(--shadow)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-dashed peer-focus-visible:outline-pink"
                  style={{ background: `var(--${c})` }}
                />
              </label>
            ))}
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="font-pixel text-pink-ink">
            {error}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button type="submit" disabled={busy} className="px-btn bg-mint px-5 py-2 font-pixel text-lg text-sticker-ink">
            {busy ? t.saving : t.save}
          </button>
          <button type="button" onClick={onClose} className="px-btn bg-surface px-4 py-2 font-pixel text-lg text-ink">
            {t.cancel}
          </button>
          {onDelete && (
            <button
              type="button"
              onClick={remove}
              disabled={busy}
              className="ml-auto font-pixel text-lg text-pink-ink underline underline-offset-4"
            >
              {confirm ? t.confirmRemove : t.remove}
            </button>
          )}
        </div>
      </motion.form>
    </motion.div>
  );
}
