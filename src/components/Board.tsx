"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { AnimatePresence, motion } from "motion/react";
import { supabase } from "@/lib/supabase";
import { sortByNext, type Birthday } from "@/lib/birthday";
import { intlTag, type Dict, type LangPref, type Locale } from "@/lib/i18n";
import { steps } from "@/lib/motion";
import { MyBirthday } from "./MyBirthday";
import type { DateValue } from "./DateFields";
import { BirthdayCard } from "./BirthdayCard";
import { BirthdayDialog, type Draft } from "./BirthdayDialog";
import { BirthdayDetail } from "./BirthdayDetail";
import { PrintCalendar } from "./PrintCalendar";
import { Settings } from "./Settings";
import { PixelIcon } from "./PixelIcon";
import { setLangPref, useLangPref } from "@/lib/useLocale";
import { setTheme, useTheme, type Theme } from "@/lib/useTheme";
import { fireConfetti } from "./Confetti";

type Props = { t: Dict; locale: Locale; user: User };
type UserSettings = { lang?: LangPref; theme?: Theme };

const COLUMNS = "id,name,day,month,year,color,relationship,gifts,whatsapp";

export function Board({ t, locale, user }: Props) {
  const [list, setList] = useState<Birthday[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [viewing, setViewing] = useState<string | null>(null);
  const [printing, setPrinting] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const langPref = useLangPref();
  const theme = useTheme();

  // As configurações salvas na conta valem em qualquer aparelho em que a pessoa entrar.
  useEffect(() => {
    const saved = user.user_metadata?.settings as UserSettings | undefined;
    if (saved?.lang) setLangPref(saved.lang);
    if (saved?.theme) setTheme(saved.theme);
    // Só ao entrar: depois disso, quem manda é a tela de configurações.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveSettings = useCallback(
    (patch: UserSettings) => {
      if (patch.lang) setLangPref(patch.lang);
      if (patch.theme) setTheme(patch.theme);
      supabase().auth.updateUser({
        data: { settings: { lang: langPref, theme, ...patch } },
      });
    },
    [langPref, theme],
  );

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
  const today = sorted.filter((b) => b.days === 0);
  const upcoming = sorted.filter((b) => b.days > 0);
  const myBirthday =
    (user.user_metadata?.birthday as DateValue | undefined) ?? null;
  // Nome salvo pela pessoa; enquanto não salvar, usa o primeiro nome da conta Google. Vazio = sem nome.
  const meta = user.user_metadata ?? {};
  const myName: string =
    typeof meta.nickname === "string"
      ? meta.nickname
      : (String(meta.full_name ?? meta.name ?? "")
          .trim()
          .split(/\s+/)[0] ?? "");

  const saveMine = useCallback(async (v: DateValue, nickname: string) => {
    const { error } = await supabase().auth.updateUser({
      data: { birthday: v, nickname },
    });
    return !error;
  }, []);

  const months = useMemo(() => {
    const long = new Intl.DateTimeFormat(intlTag[locale], { month: "long" });
    const short = new Intl.DateTimeFormat(intlTag[locale], { month: "short" });
    return Array.from({ length: 12 }, (_, i) => {
      const d = new Date(2000, i, 1);
      return { long: long.format(d), short: short.format(d).replace(".", "") };
    });
  }, [locale]);
  const monthNames = useMemo(() => months.map((m) => m.long), [months]);

  const save = useCallback(async (d: Draft) => {
    const row = {
      name: d.name,
      day: d.day,
      month: d.month,
      year: d.year,
      color: d.color,
      relationship: d.relationship,
      gifts: d.gifts,
      whatsapp: d.whatsapp,
    };
    const db = supabase().from("birthdays");
    const { data, error } = d.id
      ? await db.update(row).eq("id", d.id).select(COLUMNS).single()
      : await db.insert(row).select(COLUMNS).single();
    if (error || !data) return false;
    const saved = data as Birthday;
    setList((l) =>
      d.id ? l.map((b) => (b.id === saved.id ? saved : b)) : [...l, saved],
    );
    setDraft(null);
    if (d.id) setViewing(saved.id); // volta para a ficha depois de editar
    fireConfetti();
    return true;
  }, []);

  const remove = useCallback(async (id: string) => {
    const { error } = await supabase().from("birthdays").delete().eq("id", id);
    if (error) return false;
    setList((l) => l.filter((b) => b.id !== id));
    setDraft(null);
    setViewing(null);
    return true;
  }, []);

  const close = useCallback(() => setDraft(null), []);
  const closeView = useCallback(() => setViewing(null), []);
  const viewed = viewing ? sorted.find((b) => b.id === viewing) : undefined;

  const openNew = () => {
    const now = new Date();
    setDraft({
      name: "",
      day: now.getDate(),
      month: now.getMonth() + 1,
      year: null,
      color: "pink",
      relationship: null,
      gifts: null,
      whatsapp: null,
    });
  };

  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-5 pb-28 sm:px-8">
      <header className="flex items-center justify-between gap-4 py-5">
        <p className="font-pixel text-2xl leading-none whitespace-nowrap sm:text-3xl">
          Indie <span className="text-pink-ink">Birthday</span>
        </p>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setPrinting(true)}
            aria-label={t.printOpen}
            title={t.printOpen}
            className="px-btn grid size-10 place-items-center bg-surface text-ink"
          >
            <PixelIcon name="printer" />
          </button>
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label={t.settings}
            title={t.settings}
            className="px-btn grid size-10 place-items-center bg-surface text-ink"
          >
            <PixelIcon name="gear" />
          </button>
          <button
            type="button"
            onClick={() => supabase().auth.signOut()}
            className="text-sm font-bold whitespace-nowrap underline underline-offset-4"
          >
            {t.logout}
          </button>
        </div>
      </header>

      <MyBirthday
        t={t}
        value={myBirthday}
        name={myName}
        monthNames={monthNames}
        onSave={saveMine}
      />

      {loaded && list.length === 0 && (
        <div className="py-6">
          <h2 className="font-pixel text-4xl sm:text-5xl">{t.emptyTitle}</h2>
          <p className="mt-1 text-ink-soft">{t.emptyText}</p>
        </div>
      )}

      {today.length > 0 && (
        <section className="py-6">
          <h2 className="mb-5 flex items-center gap-3 font-pixel text-4xl sm:text-5xl">
            <span
              className="inline-block size-4 shrink-0 bg-pink"
              aria-hidden="true"
            />
            {t.todayTitle(today.length)}
          </h2>
          <ul className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {today.map((b, i) => (
                <BirthdayCard
                  key={b.id}
                  big
                  b={b}
                  t={t}
                  locale={locale}
                  index={i}
                  monthShort={months[b.month - 1].short}
                  onOpen={() => setViewing(b.id)}
                />
              ))}
            </AnimatePresence>
          </ul>
        </section>
      )}

      {upcoming.length > 0 && (
        <section className="py-6">
          <h2 className="mb-5 font-pixel text-4xl sm:text-5xl">{t.upcoming}</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {upcoming.map((b, i) => (
                <BirthdayCard
                  key={b.id}
                  b={b}
                  t={t}
                  locale={locale}
                  index={i}
                  monthShort={months[b.month - 1].short}
                  onOpen={() => setViewing(b.id)}
                />
              ))}
            </AnimatePresence>
          </ul>
        </section>
      )}

      {list.length > 0 && (
        <div className="py-8">
          <button
            type="button"
            onClick={() => setPrinting(true)}
            className="px-btn flex items-center gap-3 bg-surface px-5 py-3 text-lg font-bold text-ink"
          >
            <PixelIcon name="printer" />
            {t.printOpen}
          </button>
        </div>
      )}

      <AnimatePresence>
        {settingsOpen && (
          <Settings
            key="settings"
            t={t}
            locale={locale}
            lang={langPref}
            theme={theme}
            onLang={(lang) => saveSettings({ lang })}
            onTheme={(th) => saveSettings({ theme: th })}
            onClose={() => setSettingsOpen(false)}
            onDeleteAccount={async () => {
              const { error } = await supabase().rpc("delete_own_account");
              if (error) throw error;
              await supabase().auth.signOut({ scope: "local" });
            }}
          />
        )}
      </AnimatePresence>

      {printing && (
        <PrintCalendar
          t={t}
          locale={locale}
          list={list}
          mine={myBirthday}
          onClose={() => setPrinting(false)}
        />
      )}

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, duration: 0.3, ease: steps(4) }}
        className="fixed right-5 bottom-5 z-20 sm:right-8 sm:bottom-8"
      >
        <button
          type="button"
          onClick={openNew}
          className="add-btn flex items-center gap-3 py-2.5 pr-5 pl-2.5 text-lg font-bold"
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center border-[3px] border-[#2b2340] bg-pink"
          >
            <svg viewBox="0 0 5 5" width={14} height={14} className="pixelated">
              <rect x={2} y={0} width={1} height={5} fill="#2b2340" />
              <rect x={0} y={2} width={5} height={1} fill="#2b2340" />
            </svg>
          </span>
          {t.add}
        </button>
      </motion.div>

      <AnimatePresence>
        {viewed && !draft && (
          <BirthdayDetail
            key="detail"
            t={t}
            locale={locale}
            b={viewed}
            onClose={closeView}
            onEdit={() => {
              const {
                id,
                name,
                day,
                month,
                year,
                color,
                relationship,
                gifts,
                whatsapp,
              } = viewed;
              setViewing(null);
              setDraft({
                id,
                name,
                day,
                month,
                year,
                color,
                relationship,
                gifts,
                whatsapp,
              });
            }}
          />
        )}
        {draft && (
          <BirthdayDialog
            key="dialog"
            t={t}
            locale={locale}
            initial={draft}
            monthNames={monthNames}
            onSave={save}
            onDelete={draft.id ? () => remove(draft.id!) : undefined}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
