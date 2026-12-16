"use client";

import { useState } from "react";
import {
  intlTag,
  localeNames,
  locales,
  type Dict,
  type LangPref,
  type Locale,
} from "@/lib/i18n";
import type { Theme } from "@/lib/useTheme";
import { Modal } from "./Modal";
import { LegalLinks } from "./LegalLinks";

type Props = {
  t: Dict;
  /** Idioma em uso agora (no automático, o que foi detectado). */
  locale: Locale;
  lang: LangPref;
  theme: Theme;
  onLang: (l: LangPref) => void;
  onTheme: (t: Theme) => void;
  onClose: () => void;
  onDeleteAccount: () => Promise<void>;
};

type Option<V> = { value: V; label: string; lang?: string };

function Segmented<V extends string>({
  name,
  value,
  options,
  onChange,
}: {
  name: string;
  value: V;
  options: Option<V>[];
  onChange: (v: V) => void;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          lang={o.lang}
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={`-ml-[3px] border-[3px] border-line px-4 py-2 font-bold first:ml-0 ${
            value === o.value
              ? "bg-ink text-paper"
              : "bg-surface text-ink hover:bg-sun hover:text-sticker-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Settings({
  t,
  locale,
  lang,
  theme,
  onLang,
  onTheme,
  onClose,
  onDeleteAccount,
}: Props) {
  const [step, setStep] = useState<"idle" | "confirm" | "busy" | "error">(
    "idle",
  );

  async function del() {
    if (step === "idle" || step === "error") return setStep("confirm");
    setStep("busy");
    try {
      await onDeleteAccount();
    } catch (e) {
      console.error("delete account", e);
      setStep("error");
    }
  }

  return (
    <Modal onClose={onClose} labelledBy="settings-title">
      <div className="flex flex-col gap-6">
        <h2 id="settings-title" className="font-pixel text-4xl leading-none">
          {t.settings}
        </h2>

        <section className="flex flex-col gap-2">
          <h3 className="text-sm font-bold">{t.language}</h3>
          <div
            role="radiogroup"
            aria-label={t.language}
            className="grid grid-cols-2 gap-2 sm:grid-cols-3"
          >
            {(["auto", ...locales] as LangPref[]).map((l) => {
              const on = lang === l;
              return (
                <button
                  key={l}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  lang={l === "auto" ? undefined : intlTag[l]}
                  onClick={() => onLang(l)}
                  className={`flex items-center justify-center gap-2 border-[3px] border-line px-3 py-2 text-center ${
                    l === "auto" ? "col-span-2 sm:col-span-3" : ""
                  } ${on ? "bg-ink text-paper" : "bg-surface text-ink hover:bg-sun hover:text-sticker-ink"}`}
                >
                  <span className="flex min-w-0 flex-col items-center leading-tight">
                    <span className="font-bold">
                      {l === "auto" ? t.langAuto : localeNames[l]}
                    </span>
                    {l === "auto" && (
                      <span
                        className={`text-xs ${on ? "opacity-80" : "text-ink-soft"}`}
                      >
                        {t.langAutoHint} {on && `(${localeNames[locale]})`}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="text-sm font-bold">{t.themeLabel}</h3>
          <Segmented<Theme>
            name={t.themeLabel}
            value={theme}
            onChange={onTheme}
            options={[
              { value: "light", label: t.themeLight },
              { value: "dark", label: t.themeDark },
            ]}
          />
        </section>

        <section className="flex flex-col gap-2 border-t-[3px] border-dashed border-line pt-4">
          <h3 className="text-sm font-bold">{t.account}</h3>
          <p className="text-sm text-ink-soft">
            {step === "confirm" ? t.deleteAccountConfirm : t.deleteAccountHint}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={del}
              disabled={step === "busy"}
              className={`px-btn px-4 py-2 font-bold ${step === "confirm" || step === "busy" ? "bg-pink-ink text-white" : "bg-surface text-pink-ink"}`}
            >
              {step === "busy"
                ? t.deleting
                : step === "confirm"
                  ? t.deleteAccountYes
                  : t.deleteAccount}
            </button>
            {step === "confirm" && (
              <button
                type="button"
                onClick={() => setStep("idle")}
                className="px-btn bg-surface px-4 py-2 font-bold text-ink"
              >
                {t.cancel}
              </button>
            )}
          </div>
          {step === "error" && (
            <p role="alert" className="text-sm font-bold text-pink-ink">
              {t.errorGeneric}
            </p>
          )}
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-btn bg-mint px-5 py-2 text-lg font-bold text-sticker-ink"
          >
            {t.done}
          </button>
          <LegalLinks t={t} />
        </div>
      </div>
    </Modal>
  );
}
