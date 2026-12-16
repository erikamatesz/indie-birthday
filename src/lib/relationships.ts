import type { Locale } from "./i18n";

/** Rótulos na ordem dos idiomas: pt, en, es, fr, it, de, eo. */
type Labels = [
  pt: string,
  en: string,
  es: string,
  fr: string,
  it: string,
  de: string,
  eo: string,
];
type Item = { key: string; labels: Labels };
type Group = { key: string; labels: Labels; items: Item[] };

const ORDER: Locale[] = ["pt", "en", "es", "fr", "it", "de", "eo"];
const i = (key: string, ...labels: Labels): Item => ({ key, labels });
export const pick = (labels: Labels, locale: Locale) =>
  labels[ORDER.indexOf(locale)];

export const relationshipGroups: Group[] = [
  {
    key: "love",
    labels: ["Amor", "Love", "Amor", "Amour", "Amore", "Liebe", "Amo"],
    items: [
      i(
        "boyfriend",
        "Namorado",
        "Boyfriend",
        "Novio",
        "Copain",
        "Fidanzato",
        "Freund",
        "Koramiko",
      ),
      i(
        "girlfriend",
        "Namorada",
        "Girlfriend",
        "Novia",
        "Copine",
        "Fidanzata",
        "Freundin",
        "Koramikino",
      ),
      i(
        "fling",
        "Ficante",
        "Fling",
        "Rollo",
        "Flirt",
        "Flirt",
        "Affäre",
        "Flirto",
      ),
      i(
        "crush",
        "Crush",
        "Crush",
        "Crush",
        "Crush",
        "Cotta",
        "Schwarm",
        "Enamiĝo",
      ),
      i(
        "husband",
        "Marido",
        "Husband",
        "Marido",
        "Mari",
        "Marito",
        "Ehemann",
        "Edzo",
      ),
      i(
        "wife",
        "Esposa",
        "Wife",
        "Esposa",
        "Femme",
        "Moglie",
        "Ehefrau",
        "Edzino",
      ),
      i("ex", "Ex", "Ex", "Ex", "Ex", "Ex", "Ex", "Eksa"),
    ],
  },
  {
    key: "family",
    labels: [
      "Família",
      "Family",
      "Familia",
      "Famille",
      "Famiglia",
      "Familie",
      "Familio",
    ],
    items: [
      i(
        "family",
        "Família",
        "Family",
        "Familia",
        "Famille",
        "Famiglia",
        "Familie",
        "Familio",
      ),
      i(
        "mother",
        "Mãe",
        "Mother",
        "Madre",
        "Mère",
        "Madre",
        "Mutter",
        "Patrino",
      ),
      i("father", "Pai", "Father", "Padre", "Père", "Padre", "Vater", "Patro"),
      i(
        "stepmother",
        "Madrasta",
        "Stepmother",
        "Madrastra",
        "Belle-mère",
        "Matrigna",
        "Stiefmutter",
        "Duonpatrino",
      ),
      i(
        "stepfather",
        "Padrasto",
        "Stepfather",
        "Padrastro",
        "Beau-père",
        "Patrigno",
        "Stiefvater",
        "Duonpatro",
      ),
      i(
        "brother",
        "Irmão",
        "Brother",
        "Hermano",
        "Frère",
        "Fratello",
        "Bruder",
        "Frato",
      ),
      i(
        "sister",
        "Irmã",
        "Sister",
        "Hermana",
        "Sœur",
        "Sorella",
        "Schwester",
        "Fratino",
      ),
      i("son", "Filho", "Son", "Hijo", "Fils", "Figlio", "Sohn", "Filo"),
      i(
        "daughter",
        "Filha",
        "Daughter",
        "Hija",
        "Fille",
        "Figlia",
        "Tochter",
        "Filino",
      ),
      i(
        "stepson",
        "Enteado",
        "Stepson",
        "Hijastro",
        "Beau-fils",
        "Figliastro",
        "Stiefsohn",
        "Duonfilo",
      ),
      i(
        "stepdaughter",
        "Enteada",
        "Stepdaughter",
        "Hijastra",
        "Belle-fille",
        "Figliastra",
        "Stieftochter",
        "Duonfilino",
      ),
      i(
        "grandson",
        "Neto",
        "Grandson",
        "Nieto",
        "Petit-fils",
        "Nipote (nonno)",
        "Enkel",
        "Nepo",
      ),
      i(
        "granddaughter",
        "Neta",
        "Granddaughter",
        "Nieta",
        "Petite-fille",
        "Nipote (nonna)",
        "Enkelin",
        "Nepino",
      ),
      i(
        "grandfather",
        "Avô",
        "Grandfather",
        "Abuelo",
        "Grand-père",
        "Nonno",
        "Großvater",
        "Avo",
      ),
      i(
        "grandmother",
        "Avó",
        "Grandmother",
        "Abuela",
        "Grand-mère",
        "Nonna",
        "Großmutter",
        "Avino",
      ),
      i(
        "great_grandfather",
        "Bisavô",
        "Great-grandfather",
        "Bisabuelo",
        "Arrière-grand-père",
        "Bisnonno",
        "Urgroßvater",
        "Praavo",
      ),
      i(
        "great_grandmother",
        "Bisavó",
        "Great-grandmother",
        "Bisabuela",
        "Arrière-grand-mère",
        "Bisnonna",
        "Urgroßmutter",
        "Praavino",
      ),
      i("uncle", "Tio", "Uncle", "Tío", "Oncle", "Zio", "Onkel", "Onklo"),
      i("aunt", "Tia", "Aunt", "Tía", "Tante", "Zia", "Tante", "Onklino"),
      i(
        "cousin",
        "Prima / Primo",
        "Cousin",
        "Prima / Primo",
        "Cousine / Cousin",
        "Cugina / Cugino",
        "Cousine / Cousin",
        "Kuzino / Kuzo",
      ),
      i(
        "nephew",
        "Sobrinho",
        "Nephew",
        "Sobrino",
        "Neveu",
        "Nipote (zio)",
        "Neffe",
        "Nevo",
      ),
      i(
        "niece",
        "Sobrinha",
        "Niece",
        "Sobrina",
        "Nièce",
        "Nipote (zia)",
        "Nichte",
        "Nevino",
      ),
      i(
        "godfather",
        "Padrinho",
        "Godfather",
        "Padrino",
        "Parrain",
        "Padrino",
        "Pate",
        "Baptopatro",
      ),
      i(
        "godmother",
        "Madrinha",
        "Godmother",
        "Madrina",
        "Marraine",
        "Madrina",
        "Patin",
        "Baptopatrino",
      ),
      i(
        "godson",
        "Afilhado",
        "Godson",
        "Ahijado",
        "Filleul",
        "Figlioccio",
        "Patensohn",
        "Baptofilo",
      ),
      i(
        "goddaughter",
        "Afilhada",
        "Goddaughter",
        "Ahijada",
        "Filleule",
        "Figlioccia",
        "Patentochter",
        "Baptofilino",
      ),
      i(
        "father_in_law",
        "Sogro",
        "Father-in-law",
        "Suegro",
        "Beau-père (conjoint)",
        "Suocero",
        "Schwiegervater",
        "Bopatro",
      ),
      i(
        "mother_in_law",
        "Sogra",
        "Mother-in-law",
        "Suegra",
        "Belle-mère (conjoint)",
        "Suocera",
        "Schwiegermutter",
        "Bopatrino",
      ),
      i(
        "brother_in_law",
        "Cunhado",
        "Brother-in-law",
        "Cuñado",
        "Beau-frère",
        "Cognato",
        "Schwager",
        "Bofrato",
      ),
      i(
        "sister_in_law",
        "Cunhada",
        "Sister-in-law",
        "Cuñada",
        "Belle-sœur",
        "Cognata",
        "Schwägerin",
        "Bofratino",
      ),
    ],
  },
  {
    key: "friends",
    labels: [
      "Amizade e convívio",
      "Friends and others",
      "Amistad y entorno",
      "Amis et entourage",
      "Amicizia e dintorni",
      "Freunde und Umfeld",
      "Amikoj kaj ĉirkaŭaĵo",
    ],
    items: [
      i(
        "friend",
        "Amiga / Amigo",
        "Friend",
        "Amiga / Amigo",
        "Amie / Ami",
        "Amica / Amico",
        "Freundin / Freund",
        "Amikino / Amiko",
      ),
      i(
        "best_friend",
        "BFF",
        "Best friend",
        "Mejor amiga / Mejor amigo",
        "Meilleure amie / Meilleur ami",
        "Migliore amica / Migliore amico",
        "Beste Freundin / Bester Freund",
        "Plej bona amik(in)o",
      ),
      i(
        "acquaintance",
        "Conhecida / Conhecido",
        "Acquaintance",
        "Conocida / Conocido",
        "Connaissance",
        "Conoscente",
        "Bekannte / Bekannter",
        "Konato",
      ),
      i(
        "neighbor",
        "Vizinha / Vizinho",
        "Neighbor",
        "Vecina / Vecino",
        "Voisine / Voisin",
        "Vicina / Vicino",
        "Nachbarin / Nachbar",
        "Najbarino / Najbaro",
      ),
      i(
        "sports_mate",
        "Colega de esportes",
        "Sports buddy",
        "Compañera / Compañero de deporte",
        "Partenaire de sport",
        "Compagna / Compagno di sport",
        "Sportpartnerin / Sportpartner",
        "Sportkunulo",
      ),
      i(
        "pet",
        "Pet",
        "Pet",
        "Mascota",
        "Animal de compagnie",
        "Animale domestico",
        "Haustier",
        "Dorlotbesto",
      ),
      i("other", "Outro", "Other", "Otro", "Autre", "Altro", "Andere", "Alia"),
    ],
  },
  {
    key: "work",
    labels: [
      "Trabalho e estudos",
      "Work and school",
      "Trabajo y estudios",
      "Travail et études",
      "Lavoro e studio",
      "Arbeit und Ausbildung",
      "Laboro kaj studoj",
    ],
    items: [
      i(
        "coworker",
        "Colega de trabalho",
        "Coworker",
        "Compañera / Compañero de trabajo",
        "Collègue",
        "Collega di lavoro",
        "Kollegin / Kollege",
        "Kolego",
      ),
      i(
        "boss",
        "Chefe",
        "Boss",
        "Jefa / Jefe",
        "Patronne / Patron",
        "Capo",
        "Chefin / Chef",
        "Estro",
      ),
      i(
        "classmate",
        "Colega de escola",
        "Schoolmate",
        "Compañera / Compañero de colegio",
        "Camarade d’école",
        "Compagna / Compagno di scuola",
        "Schulfreundin / Schulfreund",
        "Lernejkunulo",
      ),
      i(
        "college_mate",
        "Colega de faculdade",
        "College classmate",
        "Compañera / Compañero de universidad",
        "Camarade de fac",
        "Collega d’università",
        "Studienkollegin / Studienkollege",
        "Universitata kunstudanto",
      ),
      i(
        "grad_mate",
        "Colega da pós",
        "Grad school classmate",
        "Compañera / Compañero de posgrado",
        "Camarade de master spécialisé",
        "Collega del master",
        "Kollegin / Kollege aus der Weiterbildung",
        "Kunstudanto de postdiploma kurso",
      ),
      i(
        "masters_mate",
        "Colega do mestrado",
        "Master’s classmate",
        "Compañera / Compañero de máster",
        "Camarade de master",
        "Collega della laurea magistrale",
        "Kollegin / Kollege aus dem Master",
        "Kunstudanto de magistro",
      ),
      i(
        "phd_mate",
        "Colega do doutorado",
        "PhD colleague",
        "Compañera / Compañero de doctorado",
        "Collègue de doctorat",
        "Collega di dottorato",
        "Kollegin / Kollege aus der Promotion",
        "Doktoriĝa kolego",
      ),
      i(
        "postdoc_mate",
        "Colega do pós-doc",
        "Postdoc colleague",
        "Compañera / Compañero de posdoc",
        "Collègue de postdoc",
        "Collega di postdoc",
        "Kollegin / Kollege aus dem Postdoc",
        "Postdoktoriĝa kolego",
      ),
      i(
        "teacher",
        "Professora / Professor",
        "Teacher",
        "Profesora / Profesor",
        "Professeure / Professeur",
        "Insegnante",
        "Lehrerin / Lehrer",
        "Instruistino / Instruisto",
      ),
      i(
        "student",
        "Aluna / Aluno",
        "Student",
        "Alumna / Alumno",
        "Élève",
        "Studentessa / Studente",
        "Schülerin / Schüler",
        "Lernantino / Lernanto",
      ),
    ],
  },
];

const byKey = new Map(
  relationshipGroups.flatMap((g) => g.items.map((it) => [it.key, it])),
);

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

export function normalizeRelationship(
  key: string | null | undefined,
): string | null {
  if (!key) return null;
  return LEGACY[key] ?? key;
}

export const isKnownRelationship = (key: string | null | undefined) =>
  !!key && byKey.has(normalizeRelationship(key)!);

/** Rótulo no idioma; um texto livre digitado pela pessoa aparece como foi escrito. */
export function relationshipLabel(
  key: string | null | undefined,
  locale: Locale,
) {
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
  return f.startsWith(q)
    ? 0
    : f.split(/[\s/-]+/).some((w) => w.startsWith(q))
      ? 1
      : 2;
}

/** Procura em todos os idiomas, mas mostra o rótulo no idioma atual. */
export function searchRelationships(query: string, locale: Locale) {
  const q = fold(query);
  return relationshipGroups
    .map((g) => ({
      key: g.key,
      label: pick(g.labels, locale),
      items: g.items
        .filter(
          (it) =>
            !q ||
            it.labels.some((l) => fold(l).includes(q)) ||
            fold(it.key.replace(/_/g, " ")).includes(q),
        )
        .map((it) => ({ key: it.key, label: pick(it.labels, locale) }))
        .sort((a, b) => rank(a.label, q) - rank(b.label, q)),
    }))
    .filter((g) => g.items.length);
}

/** Converte o que foi digitado: se bater exatamente com um rótulo, vira a chave; senão fica o texto livre. */
export function resolveRelationship(
  text: string,
  locale: Locale,
): string | null {
  const q = fold(text);
  if (!q) return null;
  for (const it of byKey.values())
    if (
      fold(pick(it.labels, locale)) === q ||
      it.labels.some((l) => fold(l) === q)
    )
      return it.key;
  return text.trim().slice(0, 40);
}
