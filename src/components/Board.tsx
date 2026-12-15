"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { supabase } from "@/lib/supabase";
import { sortByNext, type Birthday } from "@/lib/birthday";
import { intlTag, type Dict, type Locale } from "@/lib/i18n";
import { steps } from "@/lib/motion";
import { PixelCake } from "./PixelCake";
import { BirthdayCard } from "./BirthdayCard";
import { BirthdayDialog, type Draft } from "./BirthdayDialog";
import { LangSwitch } from "./LangSwitch";
import { fireConfetti } from "./Confetti";

type Props = { t: Dict; locale: Locale; onLocale: (l: Locale) => void };

const COLUMNS = "id,name,day,month,year,color";

export function Board({ t, locale, onLocale }: Props) {
  const [list, setList] = useState<Birthday[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);
  const celebrated = useRef(false);

  useEffect(() => {
    supabase()
      .from("birthdays")
      .select(COLUMNS)
      .order("created_at")
      .then(({ data }) => {
        setList((data as Birthday[]) ?? []);
        setLoaded(true);
      });
  }, []);

  const sorted = useMemo(() => sortByNext(list), [list]);
  const next = sorted[0];

  const months = useMemo(() => {
    const long = new Intl.DateTimeFormat(intlTag[locale], { month: "long" });
    const short = new Intl.DateTimeFormat(intlTag[locale], { month: "short" });
    return Array.from({ length: 12 }, (_, i) => {
      const d = new Date(2000, i, 1);
      return { long: long.format(d), short: short.format(d).replace(".", "") };
    });
  }, [locale]);

  // Se alguém faz aniversário hoje, a festa começa sozinha.
  useEffect(() => {
    if (loaded && next?.days === 0 && !celebrated.current) {
      celebrated.current = true;
      const id = setTimeout(() => fireConfetti(160), 700);
      return () => clearTimeout(id);
    }
  }, [loaded, next]);

  const save = useCallback(async (d: Draft) => {
    const row = { name: d.name, day: d.day, month: d.month, year: d.year, color: d.color };
    const db = supabase().from("birthdays");
    const { data, error } = d.id
      ? await db.update(row).eq("id", d.id).select(COLUMNS).single()
      : await db.insert(row).select(COLUMNS).single();
    if (error || !data) return false;
    const saved = data as Birthday;
    setList((l) => (d.id ? l.map((b) => (b.id === saved.id ? saved : b)) : [...l, saved]));
    setDraft(null);
    fireConfetti();
    return true;
  }, []);

  const remove = useCallback(async (id: string) => {
    const { error } = await supabase().from("birthdays").delete().eq("id", id);
    if (error) return false;
    setList((l) => l.filter((b) => b.id !== id));
    setDraft(null);
    return true;
  }, []);

  const close = useCallback(() => setDraft(null), []);

  const openNew = () => {
    const now = new Date();
    setDraft({ name: "", day: now.getDate(), month: now.getMonth() + 1, year: null, color: "pink" });
  };

  const whenText = (days: number) => (days === 0 ? t.today : days === 1 ? t.tomorrow : t.inDays(days));

  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-5 pb-28 sm:px-8">
      <header className="flex items-center justify-between gap-4 py-5">
        <p className="font-pixel text-lg leading-none sm:text-xl">
          Indie <span className="text-pink-ink">Birthday</span>
        </p>
        <div className="flex items-center gap-3">
          <LangSwitch locale={locale} onChange={onLocale} />
          <button
            type="button"
            onClick={() => supabase().auth.signOut()}
            className="font-pixel text-sm underline underline-offset-4"
          >
            {t.logout}
          </button>
        </div>
      </header>

      <section aria-live="polite" className="grid items-end gap-6 py-6 sm:grid-cols-[auto_1fr] sm:gap-10 sm:py-12">
        <motion.div
          key={next?.color ?? "empty"}
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: steps(5) }}
        >
          <PixelCake size={180} color={next?.color ?? "grape"} />
        </motion.div>
        <div className="min-w-0">
          {!loaded ? null : next ? (
            <motion.div
              key={next.id + locale}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, ease: steps(4) }}
            >
              <p className="font-pixel text-base uppercase text-ink-soft">{t.next}</p>
              <h1 className="mt-1 break-words font-pixel text-5xl leading-[0.95] sm:text-7xl">
                {next.days === 0 ? t.happy(next.name) : next.name}
              </h1>
              <p className="mt-3 font-pixel text-xl sm:text-2xl">
                <span className="px-box inline-block bg-sun px-2 text-sticker-ink">{whenText(next.days)}</span>
                {next.turns && <span className="ml-3">{t.turns(next.turns)}</span>}
              </p>
            </motion.div>
          ) : (
            <div>
              <h1 className="font-pixel text-4xl sm:text-6xl">{t.emptyTitle}</h1>
              <p className="mt-2 text-lg text-ink-soft">{t.emptyText}</p>
            </div>
          )}
        </div>
      </section>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {sorted.map((b, i) => (
            <BirthdayCard
              key={b.id}
              b={b}
              t={t}
              index={i}
              monthShort={months[b.month - 1].short}
              onOpen={() => setDraft({ ...b })}
            />
          ))}
        </AnimatePresence>
      </ul>

      <motion.button
        type="button"
        onClick={openNew}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, duration: 0.3, ease: steps(4) }}
        className="px-btn fixed right-5 bottom-5 z-20 flex items-center gap-2 bg-sun px-5 py-3 font-pixel text-xl text-sticker-ink sm:right-8 sm:bottom-8"
      >
        <span aria-hidden="true" className="text-2xl leading-none">
          +
        </span>
        {t.add}
      </motion.button>

      <AnimatePresence>
        {draft && (
          <BirthdayDialog
            key="dialog"
            t={t}
            initial={draft}
            monthNames={months.map((m) => m.long)}
            onSave={save}
            onDelete={draft.id ? () => remove(draft.id!) : undefined}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
