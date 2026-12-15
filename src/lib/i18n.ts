export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export const intlTag: Record<Locale, string> = { pt: "pt-BR", en: "en" };

export function pickLocale(cookie?: string, acceptLanguage?: string | null): Locale {
  if (cookie === "pt" || cookie === "en") return cookie;
  const first = (acceptLanguage ?? "").toLowerCase();
  const pt = first.indexOf("pt");
  const en = first.indexOf("en");
  if (en !== -1 && (pt === -1 || en < pt)) return "en";
  return "pt";
}

const pt = {
  tagline: "Um caderninho de aniversários.",
  loading: "Carregando",
  emailLabel: "Seu e-mail",
  emailPlaceholder: "voce@email.com",
  sendLink: "Enviar link mágico",
  sending: "Enviando...",
  linkSent: "Link enviado! Abra seu e-mail neste aparelho.",
  tryAgain: "Usar outro e-mail",
  logout: "Sair",
  add: "Adicionar",
  upcoming: "Próximos",
  todayTitle: (n: number): string => (n === 1 ? "Aniversário hoje" : "Aniversários hoje"),
  turnsToday: (n: number) => `faz ${n} hoje`,
  askTitle: "Quando é o seu aniversário?",
  askHint: "Vamos contar os dias pra você.",
  countLead: (n: number): string => (n === 1 ? "Falta" : "Faltam"),
  countTail: (n: number): string => (n === 1 ? "dia pro seu aniversário" : "dias pro seu aniversário"),
  happyYou: "Parabéns!",
  happyYouSub: "Hoje é o seu dia.",
  changeDate: "Alterar minha data",
  theme: "Trocar tema",
  today: "Hoje!",
  tomorrow: "Amanhã",
  inDays: (n: number) => `em ${n} dias`,
  turns: (n: number) => `faz ${n}`,
  emptyTitle: "Nenhum aniversário ainda",
  emptyText: "Adicione o primeiro adesivo.",
  newTitle: "Novo aniversário",
  editTitle: "Editar aniversário",
  name: "Nome",
  day: "Dia",
  month: "Mês",
  year: "Ano",
  color: "Cor",
  save: "Salvar",
  saving: "Salvando...",
  cancel: "Cancelar",
  remove: "Apagar",
  confirmRemove: "Apagar mesmo?",
  errorGeneric: "Algo deu errado. Tente de novo.",
  invalidDate: "Essa data não existe.",
  setupTitle: "Falta configurar o Supabase",
  setupText: "Crie o arquivo .env.local com as chaves do projeto. Veja o README.",
  colors: { pink: "Rosa", sun: "Amarelo", mint: "Verde", sky: "Azul", grape: "Lilás", peach: "Pêssego" },
};

type Dict = typeof pt;

const en: Dict = {
  tagline: "A tiny birthday notebook.",
  loading: "Loading",
  emailLabel: "Your email",
  emailPlaceholder: "you@email.com",
  sendLink: "Send magic link",
  sending: "Sending...",
  linkSent: "Link sent! Open your email on this device.",
  tryAgain: "Use another email",
  logout: "Log out",
  add: "Add",
  upcoming: "Up next",
  todayTitle: (n: number): string => (n === 1 ? "Birthday today" : "Birthdays today"),
  turnsToday: (n: number) => `turns ${n} today`,
  askTitle: "When is your birthday?",
  askHint: "We'll count the days for you.",
  countLead: (): string => "",
  countTail: (n: number) => (n === 1 ? "day until your birthday" : "days until your birthday"),
  happyYou: "Happy birthday!",
  happyYouSub: "Today is your day.",
  changeDate: "Change my date",
  theme: "Toggle theme",
  today: "Today!",
  tomorrow: "Tomorrow",
  inDays: (n: number) => `in ${n} days`,
  turns: (n: number) => `turns ${n}`,
  emptyTitle: "No birthdays yet",
  emptyText: "Add your first sticker.",
  newTitle: "New birthday",
  editTitle: "Edit birthday",
  name: "Name",
  day: "Day",
  month: "Month",
  year: "Year",
  color: "Color",
  save: "Save",
  saving: "Saving...",
  cancel: "Cancel",
  remove: "Delete",
  confirmRemove: "Really delete?",
  errorGeneric: "Something went wrong. Try again.",
  invalidDate: "That date doesn't exist.",
  setupTitle: "Supabase is not configured",
  setupText: "Create a .env.local file with your project keys. See the README.",
  colors: { pink: "Pink", sun: "Yellow", mint: "Green", sky: "Blue", grape: "Lilac", peach: "Peach" },
};

export const dictionaries: Record<Locale, Dict> = { pt, en };
export type { Dict };
