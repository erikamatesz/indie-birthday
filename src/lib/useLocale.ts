"use client";

import { useSyncExternalStore } from "react";
import { detectLocale, intlTag, type LangPref, type Locale } from "./i18n";

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

function readPref(): LangPref {
  const v = document.cookie.match(/(?:^|; )lang=(\w+)/)?.[1];
  return v === "pt" || v === "en" ? v : "auto";
}

function readLocale(): Locale {
  const pref = readPref();
  return pref === "auto" ? detectLocale(navigator.languages?.length ? navigator.languages : [navigator.language]) : pref;
}

/** Guarda a preferência ("auto" segue o navegador; sem idioma conhecido, inglês). */
export function setLangPref(pref: LangPref) {
  document.cookie =
    pref === "auto" ? "lang=; path=/; max-age=0; samesite=lax" : `lang=${pref}; path=/; max-age=31536000; samesite=lax`;
  listeners.forEach((cb) => cb());
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, readLocale, () => "en" as Locale);
}

export function useLangPref(): LangPref {
  return useSyncExternalStore(subscribe, readPref, () => "auto" as LangPref);
}

export function syncHtmlLang(l: Locale) {
  document.documentElement.lang = intlTag[l];
}
