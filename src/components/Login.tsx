"use client";

import { useEffect, useState } from "react";
import { PixelCake } from "./PixelCake";
import { supabase } from "@/lib/supabase";
import { intlTag, type Dict, type Locale } from "@/lib/i18n";
import { GOOGLE_CLIENT_ID, startGoogleLogin } from "@/lib/google";
import { useTypewriter } from "./useTypewriter";
import { LegalLinks } from "./LegalLinks";

// Logo oficial do Google, para o botão de login (uso previsto pelas diretrizes de marca do Google).
function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" width={22} height={22} aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

export function Login({
  t,
  locale,
  oauthError,
}: {
  t: Dict;
  locale: Locale;
  oauthError?: string | null;
}) {
  const tagline = useTypewriter(t.tagline);
  const [googleError, setGoogleError] = useState<string | null>(
    oauthError ?? null,
  );
  const [googleBusy, setGoogleBusy] = useState(false);

  // Voltar do Google com o botão "voltar" do navegador restaura a página: libera o botão.
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) =>
      e.persisted && setGoogleBusy(false);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  async function google() {
    setGoogleBusy(true);
    setGoogleError(null);
    // Com Client ID, vai direto ao Google (a tela mostra o domínio do app). Sem ele, passa pelo Supabase.
    if (GOOGLE_CLIENT_ID) return startGoogleLogin(intlTag[locale]);
    const { error } = await supabase().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
    // Sem erro, o navegador já está indo para o Google.
    if (error) {
      console.error("signInWithOAuth", error);
      setGoogleError(error.message);
      setGoogleBusy(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-8 px-5 py-10">
      <div className="flex flex-col items-start gap-5">
        <PixelCake size={140} color="grape" />
        <h1 className="font-pixel text-7xl leading-[0.85] sm:text-8xl">
          Indie
          <br />
          <span className="text-pink-ink">Birthday</span>
        </h1>
        <p className="min-h-6 text-lg text-ink-soft" aria-label={t.tagline}>
          {tagline}
          <span className="blink" aria-hidden="true">
            _
          </span>
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={google}
          disabled={googleBusy}
          className="px-btn flex items-center justify-center gap-3 bg-white px-5 py-3 text-lg font-bold text-sticker-ink"
        >
          <GoogleLogo />
          {t.loginGoogle}
        </button>
        {googleError && (
          <div role="alert" className="flex flex-col gap-1">
            <p className="font-bold text-pink-ink">{t.loginGoogleError}</p>
            <p className="text-xs break-words text-ink-soft">{googleError}</p>
          </div>
        )}
      </div>

      <LegalLinks t={t} />
    </main>
  );
}
