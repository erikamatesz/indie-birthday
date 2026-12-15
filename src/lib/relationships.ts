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
      i("cousin_m", "Primo", "Cousin (male)"),
      i("cousin_f", "Prima", "Cousin (female)"),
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
      i("friend_m", "Amigo", "Friend (male)"),
      i("friend_f", "Amiga", "Friend (female)"),
      i("best_friend_m", "Melhor amigo", "Best friend (male)"),
      i("best_friend_f", "Melhor amiga", "Best friend (female)"),
      i("acquaintance", "Conhecido(a)", "Acquaintance"),
      i("coworker", "Colega de trabalho", "Coworker"),
      i("boss", "Chefe", "Boss"),
      i("classmate", "Colega de sala", "Classmate"),
      i("neighbor_m", "Vizinho", "Neighbor (male)"),
      i("neighbor_f", "Vizinha", "Neighbor (female)"),
      i("teacher_m", "Professor", "Teacher (male)"),
      i("teacher_f", "Professora", "Teacher (female)"),
      i("student", "Aluno(a)", "Student"),
      i("pet", "Pet", "Pet"),
      i("other", "Outro", "Other"),
    ],
  },
];

const byKey = new Map(relationshipGroups.flatMap((g) => g.items.map((it) => [it.key, it])));

export function relationshipLabel(key: string | null | undefined, locale: Locale) {
  if (!key) return null;
  return byKey.get(key)?.[locale] ?? null;
}
