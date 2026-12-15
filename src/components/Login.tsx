"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { PixelCake } from "./PixelCake";
import { supabase } from "@/lib/supabase";
import { steps } from "@/lib/motion";
import type { Dict } from "@/lib/i18n";
import { useTypewriter } from "./useTypewriter";

export function Login({ t }: { t: Dict }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<{ message: string; detail: string } | null>(null);
  const tagline = useTypewriter(t.tagline);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const { error } = await supabase().auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    });
    if (!error) return setState("sent");
    // Mostra o motivo real em vez de uma mensagem genérica.
    console.error("signInWithOtp", error);
    const code = (error as { code?: string }).code ?? "";
    const message =
      error.status === 429 || code.startsWith("over_")
        ? t.loginRateLimit
        : code === "email_address_not_authorized"
          ? t.loginNotAuthorized
          : code === "email_provider_disabled" || code === "otp_disabled" || code === "signup_disabled"
            ? t.loginDisabled
            : code === "email_address_invalid" || code === "validation_failed"
              ? t.loginInvalidEmail
              : t.errorGeneric;
    setError({ message, detail: [code, error.message].filter(Boolean).join(": ") });
    setState("error");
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

      {state === "sent" ? (
        <motion.div
          initial={{ scale: 0.8, rotate: -3, opacity: 0 }}
          animate={{ scale: 1, rotate: -1, opacity: 1 }}
          transition={{ duration: 0.3, ease: steps(4) }}
          className="px-box bg-mint p-5 text-sticker-ink"
          role="status"
        >
          <p className="text-lg font-bold">{t.linkSent}</p>
          <button type="button" onClick={() => setState("idle")} className="mt-3 underline underline-offset-4">
            {t.tryAgain}
          </button>
        </motion.div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label htmlFor="email" className="font-bold">
            {t.emailLabel}
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-box w-full bg-surface px-4 py-3 text-lg text-ink placeholder:text-ink-soft/70"
          />
          <button
            type="submit"
            disabled={state === "sending"}
            className="px-btn mt-2 bg-pink px-5 py-3 text-lg font-bold text-sticker-ink"
          >
            {state === "sending" ? t.sending : t.sendLink}
          </button>
          {state === "error" && error && (
            <div role="alert" className="flex flex-col gap-1">
              <p className="font-bold text-pink-ink">{error.message}</p>
              {error.detail && <p className="text-xs break-words text-ink-soft">{error.detail}</p>}
            </div>
          )}
        </form>
      )}
    </main>
  );
}
