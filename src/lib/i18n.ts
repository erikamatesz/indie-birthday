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
  next: "Próximo",
  today: "Hoje!",
  tomorrow: "Amanhã",
  inDays: (n: number) => `em ${n} dias`,
  turns: (n: number) => `faz ${n}`,
  happy: (name: string) => `Parabéns, ${name}!`,
  emptyTitle: "Nenhum aniversário ainda",
  emptyText: "Adicione o primeiro adesivo.",
  newTitle: "Novo aniversário",
  editTitle: "Editar aniversário",
  name: "Nome",
  day: "Dia",
  month: "Mês",
  year: "Ano (opcional)",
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
  next: "Up next",
  today: "Today!",
  tomorrow: "Tomorrow",
  inDays: (n: number) => `in ${n} days`,
  turns: (n: number) => `turns ${n}`,
  happy: (name: string) => `Happy birthday, ${name}!`,
  emptyTitle: "No birthdays yet",
  emptyText: "Add your first sticker.",
  newTitle: "New birthday",
  editTitle: "Edit birthday",
  name: "Name",
  day: "Day",
  month: "Month",
  year: "Year (optional)",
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
