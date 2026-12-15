export const colorKeys = [
  "pink", "sun", "mint", "sky", "grape", "peach",
  "lime", "teal", "orange", "bubblegum", "periwinkle", "sand",
  "lemon", "hotpink", "cobalt", "emerald", "violet", "cyan",
] as const;
export type ColorKey = (typeof colorKeys)[number];

export type Birthday = {
  id: string;
  name: string;
  day: number;
  month: number;
  year: number | null;
  color: ColorKey;
  relationship: string | null;
  gifts: string | null;
  whatsapp: string | null;
};

const isLeap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

export function daysInMonth(month: number, year?: number | null) {
  if (month === 2) return year == null || isLeap(year) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

type DayMonth = Pick<Birthday, "day" | "month" | "year">;

function occurrence(b: DayMonth, year: number) {
  // 29/02 vira 28/02 em anos não bissextos.
  const day = b.month === 2 && b.day === 29 && !isLeap(year) ? 28 : b.day;
  return new Date(year, b.month - 1, day);
}

export function nextInfo(b: DayMonth, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let year = today.getFullYear();
  let date = occurrence(b, year);
  if (date < today) date = occurrence(b, ++year);
  const days = Math.round((date.getTime() - today.getTime()) / 86_400_000);
  const turns = b.year ? year - b.year : null;
  return { days, turns: turns && turns > 0 ? turns : null, date };
}

export function sortByNext(list: Birthday[], now = new Date()) {
  return list
    .map((b) => ({ ...b, ...nextInfo(b, now) }))
    .sort((a, b) => a.days - b.days || a.name.localeCompare(b.name));
}

export function hashRotation(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0;
  return ((Math.abs(h) % 5) - 2) * 0.8; // -1.6 a 1.6 graus
}
