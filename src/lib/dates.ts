import { intlTag, type Locale } from "./i18n";

// Os navegadores não trazem nomes de meses e dias em esperanto; ficam aqui.
const EO_MONTHS = [
  "januaro",
  "februaro",
  "marto",
  "aprilo",
  "majo",
  "junio",
  "julio",
  "aŭgusto",
  "septembro",
  "oktobro",
  "novembro",
  "decembro",
];
const EO_SHORT = [
  "jan",
  "feb",
  "mar",
  "apr",
  "maj",
  "jun",
  "jul",
  "aŭg",
  "sep",
  "okt",
  "nov",
  "dec",
];
const EO_WEEK = ["D", "L", "M", "M", "Ĵ", "V", "S"];

/** Nomes dos meses, longos e curtos, de janeiro a dezembro. */
export function monthNames(locale: Locale) {
  if (locale === "eo")
    return EO_MONTHS.map((long, i) => ({ long, short: EO_SHORT[i] }));
  const long = new Intl.DateTimeFormat(intlTag[locale], { month: "long" });
  const short = new Intl.DateTimeFormat(intlTag[locale], { month: "short" });
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date(2000, i, 1);
    return { long: long.format(d), short: short.format(d).replace(".", "") };
  });
}

/** Iniciais dos dias da semana, começando no domingo. */
export function weekdayInitials(locale: Locale) {
  if (locale === "eo") return EO_WEEK;
  const f = new Intl.DateTimeFormat(intlTag[locale], { weekday: "narrow" });
  return Array.from({ length: 7 }, (_, i) =>
    f.format(new Date(2023, 0, 1 + i)),
  ); // 01/01/2023 foi domingo
}

/** "16 de dezembro" */
export function formatDayMonth(locale: Locale, day: number, month: number) {
  if (locale === "eo") return `${day} de ${EO_MONTHS[month - 1]}`;
  return new Intl.DateTimeFormat(intlTag[locale], {
    day: "numeric",
    month: "long",
  }).format(new Date(2000, month - 1, day));
}

/** "16 de dezembro de 2026" */
export function formatFullDate(locale: Locale, date: Date, utc = false) {
  if (locale === "eo") {
    const [d, m, y] = utc
      ? [date.getUTCDate(), date.getUTCMonth(), date.getUTCFullYear()]
      : [date.getDate(), date.getMonth(), date.getFullYear()];
    return `${d} de ${EO_MONTHS[m]} ${y}`;
  }
  return new Intl.DateTimeFormat(intlTag[locale], {
    dateStyle: "long",
    ...(utc ? { timeZone: "UTC" } : {}),
  }).format(date);
}
