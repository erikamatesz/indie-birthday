"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { nextInfo, type ColorKey } from "@/lib/birthday";
import { ColorSwatches } from "./ColorSwatches";
import { steps } from "@/lib/motion";
import type { Dict } from "@/lib/i18n";
import { PixelCake } from "./PixelCake";
import { DateFields, isValidDate, type DateValue } from "./DateFields";
import { fireConfetti } from "./Confetti";

type Props = {
  t: Dict;
  value: DateValue | null;
  /** Como a pessoa quer ser chamada; vazio, a contagem aparece sem nome. */
  name: string;
  /** Cor do bolinho do topo. */
  cake: ColorKey;
  monthNames: string[];
  onSave: (v: DateValue, name: string, cake: ColorKey) => Promise<boolean>;
};

/** O topo da tela: pede a data do usuário e depois conta os dias até o aniversário dele. */
export function MyBirthday({
  t,
  value,
  name,
  cake,
  monthNames,
  onSave,
}: Props) {
  const [editing, setEditing] = useState(!value);
  const [draft, setDraft] = useState<DateValue>(
    value ?? { day: 1, month: 1, year: null },
  );
  const [nameDraft, setNameDraft] = useState(name);
  const [cakeDraft, setCakeDraft] = useState<ColorKey>(cake);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const celebrated = useRef(false);

  const info = value ? nextInfo(value) : null;
  const isToday = info?.days === 0;

  useEffect(() => {
    if (isToday && !celebrated.current) {
      celebrated.current = true;
      const id = setTimeout(() => fireConfetti(180), 700);
      return () => clearTimeout(id);
    }
  }, [isToday]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidDate(draft)) return setError(t.invalidDate);
    setBusy(true);
    setError("");
    const ok = await onSave(draft, nameDraft.trim().slice(0, 40), cakeDraft);
    setBusy(false);
    if (ok) setEditing(false);
    else setError(t.errorGeneric);
  }

  return (
    <section
      aria-live="polite"
      className="grid items-center gap-6 pt-1 pb-6 sm:grid-cols-[auto_1fr] sm:gap-10 sm:pt-3 sm:pb-12"
    >
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: steps(5) }}
      >
        <PixelCake size={180} color={editing ? cakeDraft : cake} />
      </motion.div>

      {editing ? (
        <motion.form
          key="ask"
          onSubmit={submit}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: steps(4) }}
          className="flex max-w-lg flex-col gap-4"
        >
          <div>
            <h1 className="font-pixel text-5xl leading-none sm:text-6xl">
              {t.askTitle}
            </h1>
            <p className="mt-2 text-ink-soft">{t.askHint}</p>
          </div>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-bold">
              {t.yourName}{" "}
              <span className="font-normal text-ink-soft">
                ({t.yearPlaceholder})
              </span>
            </span>
            <input
              type="text"
              value={nameDraft}
              maxLength={40}
              autoComplete="given-name"
              placeholder={t.yourNamePlaceholder}
              onChange={(e) => setNameDraft(e.target.value)}
              className="px-box w-full bg-surface px-3 py-2 text-lg text-ink placeholder:text-base"
            />
          </label>
          <DateFields
            t={t}
            value={draft}
            onChange={setDraft}
            monthNames={monthNames}
          />
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-sm font-bold">{t.cakeColor}</legend>
            <ColorSwatches
              t={t}
              name="cake"
              value={cakeDraft}
              onChange={setCakeDraft}
            />
          </fieldset>
          {error && (
            <p role="alert" className="font-bold text-pink-ink">
              {error}
            </p>
          )}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={busy}
              className="px-btn bg-mint px-5 py-2 text-lg font-bold text-sticker-ink"
            >
              {busy ? t.saving : t.save}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="px-btn bg-surface px-4 py-2 text-lg font-bold text-ink"
              >
                {t.cancel}
              </button>
            )}
          </div>
        </motion.form>
      ) : (
        info && (
          <motion.div
            key={isToday ? "today" : "count"}
            className="relative"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: steps(4) }}
          >
            {isToday ? (
              <>
                <h1 className="font-pixel text-7xl leading-none text-sun [text-shadow:4px_4px_0_var(--shadow)] sm:text-9xl">
                  {t.happyYou(name || undefined)}
                </h1>
                <p className="mt-2 font-pixel text-[1.6rem] leading-tight sm:text-4xl">
                  <span className="whitespace-nowrap">{t.happyYouSub}</span>
                  {info.turns ? (
                    <span className="whitespace-nowrap text-pink-ink">
                      {" "}
                      {t.youTurn(info.turns)}
                    </span>
                  ) : null}
                </p>
              </>
            ) : (
              <h1 className="font-pixel leading-none">
                {t.countLead(info.days, name || undefined) && (
                  <span className="block text-3xl text-ink-soft sm:text-4xl">
                    {t.countLead(info.days, name || undefined)}
                  </span>
                )}
                <span className="block text-[7rem] leading-[0.85] text-sun [text-shadow:5px_5px_0_var(--shadow)] sm:text-[10rem]">
                  {info.days}
                </span>
                <span className="block text-3xl sm:text-5xl">
                  {t.countTail(info.days)}
                </span>
              </h1>
            )}
            <button
              type="button"
              onClick={() => {
                setDraft(value!);
                setNameDraft(name);
                setCakeDraft(cake);
                setEditing(true);
              }}
              className="mt-4 text-sm font-bold whitespace-nowrap text-ink-soft underline underline-offset-4 hover:text-ink sm:absolute sm:top-full sm:left-0"
            >
              {t.changeDate}
            </button>
          </motion.div>
        )
      )}
    </section>
  );
}
