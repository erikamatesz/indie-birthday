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
  const tagline = useTypewriter(t.tagline);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const { error } = await supabase().auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    });
    setState(error ? "error" : "sent");
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-8 px-5 py-10">
      <div className="flex flex-col items-start gap-5">
        <PixelCake size={140} color="grape" />
        <h1 className="font-pixel text-5xl leading-[0.9] sm:text-6xl">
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
          <p className="font-pixel text-xl">{t.linkSent}</p>
          <button type="button" onClick={() => setState("idle")} className="mt-3 underline underline-offset-4">
            {t.tryAgain}
          </button>
        </motion.div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label htmlFor="email" className="font-pixel text-lg">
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
            className="px-btn mt-2 bg-pink px-5 py-3 font-pixel text-xl text-sticker-ink"
          >
            {state === "sending" ? t.sending : t.sendLink}
          </button>
          {state === "error" && (
            <p role="alert" className="font-pixel text-pink-ink">
              {t.errorGeneric}
            </p>
          )}
        </form>
      )}
    </main>
  );
}
