"use client";

import type { Dict, LangPref } from "@/lib/i18n";
import type { Theme } from "@/lib/useTheme";
import { Modal } from "./Modal";

type Props = {
  t: Dict;
  lang: LangPref;
  theme: Theme;
  onLang: (l: LangPref) => void;
  onTheme: (t: Theme) => void;
  onClose: () => void;
};

type Option<V> = { value: V; label: string; lang?: string };

function Segmented<V extends string>({ name, value, options, onChange }: { name: string; value: V; options: Option<V>[]; onChange: (v: V) => void }) {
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
            value === o.value ? "bg-ink text-paper" : "bg-surface text-ink hover:bg-sun hover:text-sticker-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Settings({ t, lang, theme, onLang, onTheme, onClose }: Props) {
  return (
    <Modal onClose={onClose} labelledBy="settings-title">
      <div className="flex flex-col gap-6">
        <h2 id="settings-title" className="font-pixel text-4xl leading-none">
          {t.settings}
        </h2>

        <section className="flex flex-col gap-2">
          <h3 className="text-sm font-bold">{t.language}</h3>
          <Segmented<LangPref>
            name={t.language}
            value={lang}
            onChange={onLang}
            options={[
              { value: "auto", label: t.langAuto },
              { value: "pt", label: "Português", lang: "pt-BR" },
              { value: "en", label: "English", lang: "en" },
            ]}
          />
          {lang === "auto" && <p className="text-sm text-ink-soft">{t.langAutoHint}</p>}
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

        <button type="button" onClick={onClose} className="px-btn self-start bg-mint px-5 py-2 text-lg font-bold text-sticker-ink">
          {t.done}
        </button>
      </div>
    </Modal>
  );
}
