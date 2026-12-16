"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { dictionaries, intlTag } from "@/lib/i18n";
import { setLangPref, syncHtmlLang, useLocale } from "@/lib/useLocale";
import {
  detectPlatform,
  promptInstall,
  useInstallState,
  type Platform,
} from "@/lib/install";
import { INSTALL } from "@/content/install";
import { InstallArt, type ArtKind } from "./InstallArt";
import { LangSwitch } from "./LangSwitch";
import { PixelCake } from "./PixelCake";

const ARTS: Record<Platform, ArtKind[]> = {
  android: ["android-open", "android-menu", "android-sheet", "android-confirm"],
  ios: ["ios-open", "ios-share", "ios-sheet", "ios-confirm"],
  desktop: ["desktop-open", "desktop-icon", "desktop-window"],
};
const PLATFORMS: Platform[] = ["android", "ios", "desktop"];
const noop = () => () => {};

export function InstallPage() {
  const locale = useLocale();
  const t = dictionaries[locale];
  const c = INSTALL[locale];
  const detected = useSyncExternalStore(
    noop,
    detectPlatform,
    () => "android" as Platform,
  );
  const [chosen, setChosen] = useState<Platform | null>(null);
  const tab = chosen ?? detected;
  const state = useInstallState();
  const steps = c[tab];
  const note =
    tab === "android" ? c.androidNote : tab === "ios" ? c.iosNote : null;

  useEffect(() => {
    syncHtmlLang(locale);
    document.title = `${c.title} · Indie Birthday`;
  }, [locale, c.title]);

  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col gap-8 px-5 py-8 sm:py-12">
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
        lang={intlTag[locale]}
        className="px-box flex flex-col gap-6 bg-surface p-5 sm:p-8"
      >
        <h1 className="font-pixel text-5xl leading-none hyphens-auto [overflow-wrap:anywhere] sm:text-6xl">
          {c.title}
        </h1>
        <p className="text-lg">{c.intro}</p>

        {state === "installed" && (
          <p className="border-[3px] border-line bg-mint px-4 py-3 font-bold text-sticker-ink">
            {c.installedNote}
          </p>
        )}
        {state === "available" && (
          <button
            type="button"
            onClick={() => promptInstall()}
            className="px-btn self-start bg-mint px-5 py-3 text-lg font-bold text-sticker-ink"
          >
            {c.installNow}
          </button>
        )}

        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-bold">{c.pick}</h2>
          <div role="tablist" aria-label={c.pick} className="grid grid-cols-3">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                type="button"
                role="tab"
                id={`tab-${p}`}
                aria-selected={tab === p}
                aria-controls="install-steps"
                onClick={() => setChosen(p)}
                className={`-ml-[3px] border-[3px] border-line px-2 py-2 text-sm font-bold first:ml-0 sm:text-base ${
                  tab === p
                    ? "bg-ink text-paper"
                    : "bg-surface text-ink hover:bg-sun hover:text-sticker-ink"
                }`}
              >
                {c.tabs[p]}
              </button>
            ))}
          </div>
        </section>

        <ol
          id="install-steps"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          className="flex flex-col gap-8"
        >
          {steps.map((text, i) => (
            <li
              key={`${tab}-${i}`}
              className="grid items-center gap-4 sm:grid-cols-[1fr_auto] sm:gap-8"
            >
              <div className="flex gap-3">
                <span className="font-pixel grid size-10 shrink-0 place-items-center border-[3px] border-line bg-sun text-2xl leading-none text-sticker-ink">
                  {i + 1}
                </span>
                <p className="pt-1.5 text-lg leading-relaxed">{text}</p>
              </div>
              <InstallArt kind={ARTS[tab][i]} ui={c.ui} cancel={c.ui.cancel} />
            </li>
          ))}
        </ol>
        {note && (
          <p className="border-l-[6px] border-pink-ink pl-3 text-ink-soft">
            {note}
          </p>
        )}

        <section className="grid items-center gap-6 border-t-[3px] border-dashed border-line pt-6 sm:grid-cols-[1fr_auto] sm:gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold">{c.whyTitle}</h2>
            <ul className="flex flex-col gap-1.5">
              {c.why.map((w) => (
                <li key={w} className="flex gap-2 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="mt-[0.55em] size-2 shrink-0 bg-pink-ink"
                  />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
          {tab !== "desktop" && (
            <InstallArt kind="home" ui={c.ui} cancel={c.ui.cancel} />
          )}
        </section>
      </article>

      <footer className="flex flex-wrap items-center justify-between gap-3 text-sm font-bold">
        <Link href="/" className="px-btn bg-white px-4 py-2 text-sticker-ink">
          ← {t.legalBack}
        </Link>
        <nav className="flex flex-wrap gap-3">
          {(["about", "terms", "privacy"] as const).map((o) => (
            <Link
              key={o}
              href={`/${o}`}
              className="underline hover:text-pink-ink"
            >
              {t[o]}
            </Link>
          ))}
        </nav>
      </footer>
    </main>
  );
}
