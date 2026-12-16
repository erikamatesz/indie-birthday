"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import { GOOGLE_CLIENT_ID, loadGsi, makeNonce } from "@/lib/google";
import { intlTag, type Dict, type Locale } from "@/lib/i18n";
import { useTheme } from "@/lib/useTheme";

type Props = {
  t: Dict;
  locale: Locale;
  onError: (message: string) => void;
  /** O script do Google não carregou (bloqueador, rede): volta para o login por redirecionamento. */
  onUnavailable: () => void;
};

/** Botão oficial do Google; a conta é confirmada no próprio domínio do app. */
export function GoogleButton({ t, locale, onError, onUnavailable }: Props) {
  const slot = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const cb = useRef({ onError, onUnavailable });
  useEffect(() => {
    cb.current = { onError, onUnavailable };
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [gsi, nonce] = await Promise.all([loadGsi(), makeNonce()]);
        if (cancelled || !slot.current) return;
        gsi.initialize({
          client_id: GOOGLE_CLIENT_ID,
          nonce: nonce.hashed,
          ux_mode: "popup",
          itp_support: true,
          callback: async ({ credential }) => {
            setBusy(true);
            const { error } = await supabase().auth.signInWithIdToken({
              provider: "google",
              token: credential,
              nonce: nonce.raw,
            });
            // Com sucesso, o App troca de tela sozinho (onAuthStateChange).
            if (error) {
              console.error("signInWithIdToken", error);
              cb.current.onError(error.message);
              setBusy(false);
            }
          },
        });
        slot.current.replaceChildren();
        gsi.renderButton(slot.current, {
          type: "standard",
          theme: theme === "dark" ? "filled_black" : "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          logo_alignment: "center",
          width: Math.min(
            400,
            Math.max(200, Math.floor(slot.current.clientWidth)),
          ),
          locale: intlTag[locale],
        });
        setReady(true);
      } catch (e) {
        console.error("Google Identity Services", e);
        if (!cancelled) cb.current.onUnavailable();
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [locale, theme]);

  return (
    <div className="relative">
      <div
        ref={slot}
        className={`flex min-h-11 w-full justify-center ${busy ? "invisible" : ""}`}
      />
      {(!ready || busy) && (
        <p
          className="absolute inset-0 flex items-center justify-center font-bold text-ink-soft"
          aria-live="polite"
        >
          {busy ? t.signingIn : `${t.loading}...`}
        </p>
      )}
    </div>
  );
}
