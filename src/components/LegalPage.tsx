"use client";

import { useEffect } from "react";
import Link from "next/link";
import { dictionaries, intlTag } from "@/lib/i18n";
import { CONTACT_EMAIL, LEGAL, LEGAL_DATE, type LegalDoc } from "@/lib/legal";
import { setLangPref, syncHtmlLang, useLocale } from "@/lib/useLocale";
import { LangSwitch } from "./LangSwitch";
import { formatFullDate } from "@/lib/dates";
import { PixelCake } from "./PixelCake";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const locale = useLocale();
  const t = dictionaries[locale];
  // Os textos legais existem em português e inglês; os outros idiomas leem a versão em inglês.
  const docLocale = locale === "pt" ? "pt" : "en";
  const d = LEGAL[doc][docLocale];
  const other: LegalDoc = doc === "terms" ? "privacy" : "terms";

  useEffect(() => {
    syncHtmlLang(locale);
    document.title = `${d.title} · Indie Birthday`;
  }, [locale, d.title]);

  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-8 px-5 py-8 sm:py-12">
      <header className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 font-bold hover:text-pink-ink"
        >
          <PixelCake size={44} color="grape" />
          <span className="font-pixel text-3xl leading-none">
            Indie Birthday
          </span>
        </Link>
        <LangSwitch locale={locale} onChange={setLangPref} />
      </header>

      <article
        lang={intlTag[docLocale]}
        className="px-box flex flex-col gap-6 bg-surface p-5 sm:p-8"
      >
        <div className="flex flex-col gap-2">
          <h1 className="font-pixel text-5xl leading-none sm:text-6xl">
            {d.title}
          </h1>
          <p className="text-sm text-ink-soft">
            {t.legalUpdated} {formatFullDate(locale, LEGAL_DATE, true)}
          </p>
        </div>
        <p className="text-lg">{d.intro}</p>
        {d.blocks.map((b) => (
          <section key={b.h} className="flex flex-col gap-2">
            <h2 className="text-xl font-bold">{b.h}</h2>
            {b.list && (
              <ul className="flex flex-col gap-1.5">
                {b.list.map((li) => (
                  <li key={li} className="flex gap-2 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-[0.55em] size-2 shrink-0 bg-pink-ink"
                    />
                    <span>{li}</span>
                  </li>
                ))}
              </ul>
            )}
            {b.p?.map((p) => (
              <p key={p} className="leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        ))}
        {CONTACT_EMAIL && (
          <p className="border-t-[3px] border-dashed border-line pt-4">
            {t.legalContact}{" "}
            <a
              className="font-bold text-pink-ink underline"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        )}
      </article>

      <footer className="flex flex-wrap items-center justify-between gap-3 text-sm font-bold">
        <Link href="/" className="px-btn bg-white px-4 py-2 text-sticker-ink">
          ← {t.legalBack}
        </Link>
        <Link href={`/${other}`} className="underline hover:text-pink-ink">
          {t[other]}
        </Link>
      </footer>
    </main>
  );
}
