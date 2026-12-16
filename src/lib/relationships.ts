import type { Locale } from "./i18n";

/** Rótulos na ordem dos idiomas: pt, en, es, fr, it, de. */
type Labels = [pt: string, en: string, es: string, fr: string, it: string, de: string];
type Item = { key: string; labels: Labels };
type Group = { key: string; labels: Labels; items: Item[] };

const ORDER: Locale[] = ["pt", "en", "es", "fr", "it", "de"];
const i = (key: string, ...labels: Labels): Item => ({ key, labels });
export const pick = (labels: Labels, locale: Locale) => labels[ORDER.indexOf(locale)];

export const relationshipGroups: Group[] = [
  {
    key: "love",
    labels: ["Amor", "Love", "Amor", "Amour", "Amore", "Liebe"],
    items: [
      i("boyfriend", "Namorado", "Boyfriend", "Novio", "Copain", "Fidanzato", "Freund"),
      i("girlfriend", "Namorada", "Girlfriend", "Novia", "Copine", "Fidanzata", "Freundin"),
      i("fling", "Ficante", "Fling", "Rollo", "Flirt", "Flirt", "Affäre"),
      i("crush", "Crush", "Crush", "Crush", "Crush", "Cotta", "Schwarm"),
      i("husband", "Marido", "Husband", "Marido", "Mari", "Marito", "Ehemann"),
      i("wife", "Esposa", "Wife", "Esposa", "Femme", "Moglie", "Ehefrau"),
      i("ex", "Ex", "Ex", "Ex", "Ex", "Ex", "Ex"),
    ],
  },
  {
    key: "family",
    labels: ["Família", "Family", "Familia", "Famille", "Famiglia", "Familie"],
    items: [
      i("family", "Família", "Family", "Familia", "Famille", "Famiglia", "Familie"),
      i("mother", "Mãe", "Mother", "Madre", "Mère", "Madre", "Mutter"),
      i("father", "Pai", "Father", "Padre", "Père", "Padre", "Vater"),
      i("stepmother", "Madrasta", "Stepmother", "Madrastra", "Belle-mère", "Matrigna", "Stiefmutter"),
      i("stepfather", "Padrasto", "Stepfather", "Padrastro", "Beau-père", "Patrigno", "Stiefvater"),
      i("brother", "Irmão", "Brother", "Hermano", "Frère", "Fratello", "Bruder"),
      i("sister", "Irmã", "Sister", "Hermana", "Sœur", "Sorella", "Schwester"),
      i("son", "Filho", "Son", "Hijo", "Fils", "Figlio", "Sohn"),
      i("daughter", "Filha", "Daughter", "Hija", "Fille", "Figlia", "Tochter"),
      i("stepson", "Enteado", "Stepson", "Hijastro", "Beau-fils", "Figliastro", "Stiefsohn"),
      i("stepdaughter", "Enteada", "Stepdaughter", "Hijastra", "Belle-fille", "Figliastra", "Stieftochter"),
      i("grandson", "Neto", "Grandson", "Nieto", "Petit-fils", "Nipote (nonno)", "Enkel"),
      i("granddaughter", "Neta", "Granddaughter", "Nieta", "Petite-fille", "Nipote (nonna)", "Enkelin"),
      i("grandfather", "Avô", "Grandfather", "Abuelo", "Grand-père", "Nonno", "Großvater"),
      i("grandmother", "Avó", "Grandmother", "Abuela", "Grand-mère", "Nonna", "Großmutter"),
      i("great_grandfather", "Bisavô", "Great-grandfather", "Bisabuelo", "Arrière-grand-père", "Bisnonno", "Urgroßvater"),
      i("great_grandmother", "Bisavó", "Great-grandmother", "Bisabuela", "Arrière-grand-mère", "Bisnonna", "Urgroßmutter"),
      i("uncle", "Tio", "Uncle", "Tío", "Oncle", "Zio", "Onkel"),
      i("aunt", "Tia", "Aunt", "Tía", "Tante", "Zia", "Tante"),
      i("cousin", "Prima / Primo", "Cousin", "Prima / Primo", "Cousine / Cousin", "Cugina / Cugino", "Cousine / Cousin"),
      i("nephew", "Sobrinho", "Nephew", "Sobrino", "Neveu", "Nipote (zio)", "Neffe"),
      i("niece", "Sobrinha", "Niece", "Sobrina", "Nièce", "Nipote (zia)", "Nichte"),
      i("godfather", "Padrinho", "Godfather", "Padrino", "Parrain", "Padrino", "Pate"),
      i("godmother", "Madrinha", "Godmother", "Madrina", "Marraine", "Madrina", "Patin"),
      i("godson", "Afilhado", "Godson", "Ahijado", "Filleul", "Figlioccio", "Patensohn"),
      i("goddaughter", "Afilhada", "Goddaughter", "Ahijada", "Filleule", "Figlioccia", "Patentochter"),
      i("father_in_law", "Sogro", "Father-in-law", "Suegro", "Beau-père (conjoint)", "Suocero", "Schwiegervater"),
      i("mother_in_law", "Sogra", "Mother-in-law", "Suegra", "Belle-mère (conjoint)", "Suocera", "Schwiegermutter"),
      i("brother_in_law", "Cunhado", "Brother-in-law", "Cuñado", "Beau-frère", "Cognato", "Schwager"),
      i("sister_in_law", "Cunhada", "Sister-in-law", "Cuñada", "Belle-sœur", "Cognata", "Schwägerin"),
    ],
  },
  {
    key: "friends",
    labels: ["Amizade e convívio", "Friends and others", "Amistad y entorno", "Amis et entourage", "Amicizia e dintorni", "Freunde und Umfeld"],
    items: [
      i("friend", "Amiga / Amigo", "Friend", "Amiga / Amigo", "Amie / Ami", "Amica / Amico", "Freundin / Freund"),
      i("best_friend", "BFF", "Best friend", "Mejor amiga / Mejor amigo", "Meilleure amie / Meilleur ami", "Migliore amica / Migliore amico", "Beste Freundin / Bester Freund"),
      i("acquaintance", "Conhecida / Conhecido", "Acquaintance", "Conocida / Conocido", "Connaissance", "Conoscente", "Bekannte / Bekannter"),
      i("neighbor", "Vizinha / Vizinho", "Neighbor", "Vecina / Vecino", "Voisine / Voisin", "Vicina / Vicino", "Nachbarin / Nachbar"),
      i("sports_mate", "Colega de esportes", "Sports buddy", "Compañera / Compañero de deporte", "Partenaire de sport", "Compagna / Compagno di sport", "Sportpartnerin / Sportpartner"),
      i("pet", "Pet", "Pet", "Mascota", "Animal de compagnie", "Animale domestico", "Haustier"),
      i("other", "Outro", "Other", "Otro", "Autre", "Altro", "Andere"),
    ],
  },
  {
    key: "work",
    labels: ["Trabalho e estudos", "Work and school", "Trabajo y estudios", "Travail et études", "Lavoro e studio", "Arbeit und Ausbildung"],
    items: [
      i("coworker", "Colega de trabalho", "Coworker", "Compañera / Compañero de trabajo", "Collègue", "Collega di lavoro", "Kollegin / Kollege"),
      i("boss", "Chefe", "Boss", "Jefa / Jefe", "Patronne / Patron", "Capo", "Chefin / Chef"),
      i("classmate", "Colega de escola", "Schoolmate", "Compañera / Compañero de colegio", "Camarade d’école", "Compagna / Compagno di scuola", "Schulfreundin / Schulfreund"),
      i("college_mate", "Colega de faculdade", "College classmate", "Compañera / Compañero de universidad", "Camarade de fac", "Collega d’università", "Studienkollegin / Studienkollege"),
      i("grad_mate", "Colega da pós", "Grad school classmate", "Compañera / Compañero de posgrado", "Camarade de master spécialisé", "Collega del master", "Kollegin / Kollege aus der Weiterbildung"),
      i("masters_mate", "Colega do mestrado", "Master’s classmate", "Compañera / Compañero de máster", "Camarade de master", "Collega della laurea magistrale", "Kollegin / Kollege aus dem Master"),
      i("phd_mate", "Colega do doutorado", "PhD colleague", "Compañera / Compañero de doctorado", "Collègue de doctorat", "Collega di dottorato", "Kollegin / Kollege aus der Promotion"),
      i("postdoc_mate", "Colega do pós-doc", "Postdoc colleague", "Compañera / Compañero de posdoc", "Collègue de postdoc", "Collega di postdoc", "Kollegin / Kollege aus dem Postdoc"),
      i("teacher", "Professora / Professor", "Teacher", "Profesora / Profesor", "Professeure / Professeur", "Insegnante", "Lehrerin / Lehrer"),
      i("student", "Aluna / Aluno", "Student", "Alumna / Alumno", "Élève", "Studentessa / Studente", "Schülerin / Schüler"),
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

export const isKnownRelationship = (key: string | null | undefined) => !!key && byKey.has(normalizeRelationship(key)!);

/** Rótulo no idioma; um texto livre digitado pela pessoa aparece como foi escrito. */
export function relationshipLabel(key: string | null | undefined, locale: Locale) {
  const k = normalizeRelationship(key);
  if (!k) return null;
  const it = byKey.get(k);
  return it ? pick(it.labels, locale) : k;
}

/** Sem acentos e em minúsculas, para a busca. */
export const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

/** Começa com o texto: 0; alguma palavra começa com ele: 1; resto: 2. */
function rank(label: string, q: string) {
  if (!q) return 0;
  const f = fold(label);
  return f.startsWith(q) ? 0 : f.split(/[\s/-]+/).some((w) => w.startsWith(q)) ? 1 : 2;
}

/** Procura em todos os idiomas, mas mostra o rótulo no idioma atual. */
export function searchRelationships(query: string, locale: Locale) {
  const q = fold(query);
  return relationshipGroups
    .map((g) => ({
      key: g.key,
      label: pick(g.labels, locale),
      items: g.items
        .filter((it) => !q || it.labels.some((l) => fold(l).includes(q)) || fold(it.key.replace(/_/g, " ")).includes(q))
        .map((it) => ({ key: it.key, label: pick(it.labels, locale) }))
        .sort((a, b) => rank(a.label, q) - rank(b.label, q)),
    }))
    .filter((g) => g.items.length);
}

/** Converte o que foi digitado: se bater exatamente com um rótulo, vira a chave; senão fica o texto livre. */
export function resolveRelationship(text: string, locale: Locale): string | null {
  const q = fold(text);
  if (!q) return null;
  for (const it of byKey.values()) if (fold(pick(it.labels, locale)) === q || it.labels.some((l) => fold(l) === q)) return it.key;
  return text.trim().slice(0, 40);
}
