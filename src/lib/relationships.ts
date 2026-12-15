import type { Locale } from "./i18n";

type Item = { key: string; pt: string; en: string };
type Group = { pt: string; en: string; items: Item[] };

const i = (key: string, pt: string, en: string): Item => ({ key, pt, en });

export const relationshipGroups: Group[] = [
  {
    pt: "Amor",
    en: "Love",
    items: [
      i("boyfriend", "Namorado", "Boyfriend"),
      i("girlfriend", "Namorada", "Girlfriend"),
      i("fling", "Ficante", "Fling"),
      i("husband", "Marido", "Husband"),
      i("wife", "Esposa", "Wife"),
    ],
  },
  {
    pt: "Família",
    en: "Family",
    items: [
      i("family", "Família", "Family"),
      i("mother", "Mãe", "Mother"),
      i("father", "Pai", "Father"),
      i("stepmother", "Madrasta", "Stepmother"),
      i("stepfather", "Padrasto", "Stepfather"),
      i("brother", "Irmão", "Brother"),
      i("sister", "Irmã", "Sister"),
      i("son", "Filho", "Son"),
      i("daughter", "Filha", "Daughter"),
      i("stepson", "Enteado", "Stepson"),
      i("stepdaughter", "Enteada", "Stepdaughter"),
      i("grandson", "Neto", "Grandson"),
      i("granddaughter", "Neta", "Granddaughter"),
      i("grandfather", "Avô", "Grandfather"),
      i("grandmother", "Avó", "Grandmother"),
      i("great_grandfather", "Bisavô", "Great-grandfather"),
      i("great_grandmother", "Bisavó", "Great-grandmother"),
      i("uncle", "Tio", "Uncle"),
      i("aunt", "Tia", "Aunt"),
      i("cousin", "Prima / Primo", "Cousin"),
      i("nephew", "Sobrinho", "Nephew"),
      i("niece", "Sobrinha", "Niece"),
      i("godfather", "Padrinho", "Godfather"),
      i("godmother", "Madrinha", "Godmother"),
      i("godson", "Afilhado", "Godson"),
      i("goddaughter", "Afilhada", "Goddaughter"),
      i("father_in_law", "Sogro", "Father-in-law"),
      i("mother_in_law", "Sogra", "Mother-in-law"),
      i("brother_in_law", "Cunhado", "Brother-in-law"),
      i("sister_in_law", "Cunhada", "Sister-in-law"),
    ],
  },
  {
    pt: "Amizade e convívio",
    en: "Friends and others",
    items: [
      i("friend", "Amiga / Amigo", "Friend"),
      i("best_friend", "Melhor amiga / Melhor amigo", "Best friend"),
      i("acquaintance", "Conhecida / Conhecido", "Acquaintance"),
      i("coworker", "Colega de trabalho", "Coworker"),
      i("boss", "Chefe", "Boss"),
      i("classmate", "Colega de sala", "Classmate"),
      i("neighbor", "Vizinha / Vizinho", "Neighbor"),
      i("teacher", "Professora / Professor", "Teacher"),
      i("student", "Aluna / Aluno", "Student"),
      i("pet", "Pet", "Pet"),
      i("other", "Outro", "Other"),
    ],
  },
];

const byKey = new Map(relationshipGroups.flatMap((g) => g.items.map((it) => [it.key, it])));

/**
 * Códigos antigos, de quando havia uma entrada por gênero.
 * O SQL em supabase/schema.sql converte o banco; isto cobre dados ainda não convertidos.
 */
const LEGACY: Record<string, string> = {
  friend_m: "friend",
  friend_f: "friend",
  best_friend_m: "best_friend",
  best_friend_f: "best_friend",
  cousin_m: "cousin",
  cousin_f: "cousin",
  neighbor_m: "neighbor",
  neighbor_f: "neighbor",
  teacher_m: "teacher",
  teacher_f: "teacher",
};

export function normalizeRelationship(key: string | null | undefined): string | null {
  if (!key) return null;
  return LEGACY[key] ?? key;
}

export function relationshipLabel(key: string | null | undefined, locale: Locale) {
  const k = normalizeRelationship(key);
  return k ? (byKey.get(k)?.[locale] ?? null) : null;
}
