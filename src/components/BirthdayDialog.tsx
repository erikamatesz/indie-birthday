"use client";

import { useEffect, useRef, useState } from "react";
import { colorKeys, type Birthday, type ColorKey } from "@/lib/birthday";
import { normalizeRelationship, relationshipGroups } from "@/lib/relationships";
import { formatWhatsapp, normalizeWhatsapp } from "@/lib/whatsapp";
import type { Dict, Locale } from "@/lib/i18n";
import { DateFields, isValidDate } from "./DateFields";
import { Modal } from "./Modal";
import { useTypewriter } from "./useTypewriter";

export type Draft = Omit<Birthday, "id"> & { id?: string };

type Props = {
  t: Dict;
  locale: Locale;
  initial: Draft;
  monthNames: string[];
  onSave: (d: Draft) => Promise<boolean>;
  onDelete?: () => Promise<boolean>;
  onClose: () => void;
};

const field = "px-box w-full bg-surface px-3 py-2 text-lg text-ink";
const label = "text-sm font-bold";

export function BirthdayDialog({ t, locale, initial, monthNames, onSave, onDelete, onClose }: Props) {
  const [d, setD] = useState<Draft>({ ...initial, relationship: normalizeRelationship(initial.relationship) });
  const [phone, setPhone] = useState(initial.whatsapp ? formatWhatsapp(initial.whatsapp) : "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const titleText = initial.id ? t.editTitle : t.newTitle;
  const title = useTypewriter(titleText);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => nameRef.current?.focus(), []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidDate(d)) return setError(t.invalidDate);
    const whatsapp = normalizeWhatsapp(phone);
    if (whatsapp === "invalid") return setError(t.invalidWhatsapp);
    setBusy(true);
    setError("");
    const ok = await onSave({
      ...d,
      name: d.name.trim(),
      gifts: d.gifts?.trim() || null,
      relationship: d.relationship || null,
      whatsapp,
    });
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

  return (
    <Modal onClose={onClose} labelledBy="dialog-title">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <h2 id="dialog-title" className="min-h-9 font-pixel text-4xl leading-none" aria-label={titleText}>
          {title}
          <span className="blink" aria-hidden="true">
            _
          </span>
        </h2>

        <label className="flex flex-col gap-1">
          <span className={label}>{t.name}</span>
          <input
            ref={nameRef}
            required
            maxLength={60}
            value={d.name}
            onChange={(e) => setD({ ...d, name: e.target.value })}
            className={field}
          />
        </label>

        <DateFields
          t={t}
          monthNames={monthNames}
          value={{ day: d.day, month: d.month, year: d.year }}
          onChange={(v) => setD({ ...d, ...v })}
        />

        <fieldset className="flex flex-col gap-2">
          <legend className={`mb-1 ${label}`}>{t.color}</legend>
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

        <div className="mt-2 flex items-center gap-3" aria-hidden="true">
          <span className="font-pixel text-2xl text-ink-soft">{t.optional}</span>
          <span className="h-[3px] flex-1 bg-[repeating-linear-gradient(90deg,var(--ink-soft)_0_6px,transparent_6px_12px)]" />
        </div>

        <label className="flex flex-col gap-1">
          <span className={label}>{t.relationship}</span>
          <select
            value={d.relationship ?? ""}
            onChange={(e) => setD({ ...d, relationship: e.target.value || null })}
            className={field}
          >
            <option value="">{t.relationshipNone}</option>
            {relationshipGroups.map((g) => (
              <optgroup key={g.pt} label={g[locale]}>
                {g.items.map((it) => (
                  <option key={it.key} value={it.key}>
                    {it[locale]}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className={label}>{t.gifts}</span>
          <textarea
            rows={3}
            maxLength={500}
            value={d.gifts ?? ""}
            placeholder={t.giftsPlaceholder}
            onChange={(e) => setD({ ...d, gifts: e.target.value })}
            className={`${field} resize-y placeholder:text-ink-soft/70`}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className={label}>{t.whatsapp}</span>
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            placeholder={t.whatsappPlaceholder}
            onChange={(e) => setPhone(e.target.value)}
            className={`${field} placeholder:text-ink-soft/70`}
          />
          <span className="text-xs text-ink-soft">{t.whatsappHint}</span>
        </label>

        {error && (
          <p role="alert" className="font-bold text-pink-ink">
            {error}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button type="submit" disabled={busy} className="px-btn bg-mint px-5 py-2 text-lg font-bold text-sticker-ink">
            {busy ? t.saving : t.save}
          </button>
          <button type="button" onClick={onClose} className="px-btn bg-surface px-4 py-2 text-lg font-bold text-ink">
            {t.cancel}
          </button>
          {onDelete && (
            <button
              type="button"
              onClick={remove}
              disabled={busy}
              className="ml-auto font-bold text-pink-ink underline underline-offset-4"
            >
              {confirm ? t.confirmRemove : t.remove}
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
}
