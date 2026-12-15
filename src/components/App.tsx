"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { dictionaries } from "@/lib/i18n";
import { setLangPref, syncHtmlLang, useLocale } from "@/lib/useLocale";
import { isConfigured, supabase } from "@/lib/supabase";
import { finishGoogleLogin } from "@/lib/google";
import { LoadingScreen } from "./LoadingScreen";
import { Login } from "./Login";
import { Board } from "./Board";
import { Confetti } from "./Confetti";
import { PixelWipe } from "./PixelWipe";
import { LangSwitch } from "./LangSwitch";

const MIN_LOADING_MS = 1100;

/** Erro devolvido pelo Google/Supabase na volta do login (?error_description=...). */
function readOAuthError() {
  if (typeof window === "undefined") return null;
  const q = new URLSearchParams(window.location.search);
  const h = new URLSearchParams(window.location.hash.slice(1));
  return q.get("error_description") ?? h.get("error_description");
}

/** Tira ?code= e ?error= da barra de endereço depois que o Supabase os leu. */
function cleanAuthParams() {
  const url = new URL(window.location.href);
  const had = ["code", "error", "error_code", "error_description"].some((k) =>
    url.searchParams.has(k),
  );
  ["code", "error", "error_code", "error_description"].forEach((k) =>
    url.searchParams.delete(k),
  );
  if (had || url.hash.includes("error"))
    window.history.replaceState(null, "", url.pathname + url.search);
}

export function App() {
  const locale = useLocale();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [oauthError, setOauthError] = useState(readOAuthError);
  const t = dictionaries[locale];

  useEffect(() => {
    const started = Date.now();
    const finish = () =>
      setTimeout(
        () => setReady(true),
        Math.max(0, MIN_LOADING_MS - (Date.now() - started)),
      );
    if (!isConfigured) {
      const id = finish();
      return () => clearTimeout(id);
    }
    const sb = supabase();
    let timer: ReturnType<typeof setTimeout> | undefined;
    finishGoogleLogin()
      .then((err) => {
        if (err) setOauthError(err);
        return sb.auth.getSession();
      })
      .then(({ data }) => {
        setSession(data.session);
        cleanAuthParams();
        timer = finish();
      });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => {
      sub.subscription.unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => syncHtmlLang(locale), [locale]);

  const view = !ready
    ? "loading"
    : !isConfigured
      ? "setup"
      : session
        ? "board"
        : "login";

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
          <div className="fixed top-5 right-5 z-10">
            <LangSwitch locale={locale} onChange={setLangPref} />
          </div>
          <Login t={t} locale={locale} oauthError={oauthError} />
        </>
      )}
      {view === "board" && (
        <Board
          key={session!.user.id}
          user={session!.user}
          t={t}
          locale={locale}
        />
      )}
    </>
  );
}
