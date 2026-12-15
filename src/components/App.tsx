"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { dictionaries } from "@/lib/i18n";
import { syncHtmlLang, useLocale } from "@/lib/useLocale";
import { isConfigured, supabase } from "@/lib/supabase";
import { LoadingScreen } from "./LoadingScreen";
import { Login } from "./Login";
import { Board } from "./Board";
import { Confetti } from "./Confetti";
import { PixelWipe } from "./PixelWipe";
import { LangSwitch } from "./LangSwitch";
import { ThemeToggle } from "./ThemeToggle";

const MIN_LOADING_MS = 1100;

export function App() {
  const [locale, changeLocale] = useLocale();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const t = dictionaries[locale];

  useEffect(() => {
    const started = Date.now();
    const finish = () => setTimeout(() => setReady(true), Math.max(0, MIN_LOADING_MS - (Date.now() - started)));
    if (!isConfigured) {
      const id = finish();
      return () => clearTimeout(id);
    }
    const sb = supabase();
    let timer: ReturnType<typeof setTimeout> | undefined;
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      timer = finish();
    });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => {
      sub.subscription.unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => syncHtmlLang(locale), [locale]);

  const view = !ready ? "loading" : !isConfigured ? "setup" : session ? "board" : "login";

  return (
    <>
      {view !== "loading" && <PixelWipe id={view} />}
      <Confetti />
      {view === "loading" && <LoadingScreen label={t.loading} />}
      {view === "setup" && (
        <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 px-5">
          <h1 className="font-pixel text-5xl">{t.setupTitle}</h1>
          <p className="text-lg">{t.setupText}</p>
        </main>
      )}
      {view === "login" && (
        <>
          <div className="fixed top-5 right-5 z-10 flex gap-3">
            <ThemeToggle label={t.theme} />
            <LangSwitch locale={locale} onChange={changeLocale} />
          </div>
          <Login t={t} />
        </>
      )}
      {view === "board" && <Board key={session!.user.id} user={session!.user} t={t} locale={locale} onLocale={changeLocale} />}
    </>
  );
}
