"use client";

import { useCallback, useSyncExternalStore } from "react";
import { intlTag, pickLocale, type Locale } from "./i18n";

const listeners = new Set<() => void>();

function read(): Locale {
  const cookie = document.cookie.match(/(?:^|; )lang=(\w+)/)?.[1];
  return pickLocale(cookie, navigator.languages?.join(",") || navigator.language);
}

/** Idioma: escolha salva em cookie vence; senão, o idioma do navegador. */
export function useLocale() {
  const locale = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => "pt" as Locale,
  );

  const setLocale = useCallback((l: Locale) => {
    document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
    listeners.forEach((cb) => cb());
  }, []);

  return [locale, setLocale] as const;
}

export function syncHtmlLang(l: Locale) {
  document.documentElement.lang = intlTag[l];
}
