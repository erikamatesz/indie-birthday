/**
 * Supabase simulado para a demo estática: mesmo formato das chamadas que o app usa,
 * com os dados guardados no localStorage do navegador.
 */
type Row = Record<string, unknown> & { id: string };
type Listener = (event: string, session: Session | null) => void;
type User = { id: string; email: string; user_metadata: Record<string, unknown> };
type Session = { user: User };

const KEY = "indie-birthday-demo";
const mem: Record<string, string> = {};
const store = {
  get(k: string) {
    try {
      return localStorage.getItem(k);
    } catch {
      return mem[k] ?? null;
    }
  },
  set(k: string, v: string) {
    try {
      localStorage.setItem(k, v);
    } catch {
      mem[k] = v;
    }
  },
};

const today = new Date();
const plus = (n: number) => {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + n);
  return { day: d.getDate(), month: d.getMonth() + 1 };
};

function seed(): Row[] {
  return [
    { id: "s1", name: "Ana Luíza", ...plus(0), year: 1994, color: "pink", relationship: "best_friend", gifts: "Livros de ficção científica\nCafé especial\nPlantas pequenas", whatsapp: "5511912345678" },
    { id: "s2", name: "Téo", ...plus(3), year: 2019, color: "sun", relationship: "nephew", gifts: "Blocos de montar", whatsapp: null },
    { id: "s3", name: "João", ...plus(19), year: 1988, color: "sky", relationship: "brother", gifts: null, whatsapp: null },
    { id: "s4", name: "Dona Cida", ...plus(47), year: 1961, color: "mint", relationship: "grandmother", gifts: "Orquídea, bolo de fubá", whatsapp: "5521998765432" },
    { id: "s5", name: "Bia", ...plus(75), year: 2000, color: "grape", relationship: "coworker", gifts: null, whatsapp: null },
    { id: "s6", name: "Carol", ...plus(206), year: null, color: "peach", relationship: null, gifts: null, whatsapp: null },
  ].map((r, i) => ({ ...r, created_at: i }));
}

type State = { session: Session | null; rows: Row[] };
function load(): State {
  const raw = store.get(KEY);
  if (raw) {
    try {
      return JSON.parse(raw) as State;
    } catch {}
  }
  return { session: null, rows: seed() };
}
const state = load();
const save = () => store.set(KEY, JSON.stringify(state));
const listeners = new Set<Listener>();
const emit = (e: string) => listeners.forEach((l) => l(e, state.session));
const wait = (ms = 250) => new Promise((r) => setTimeout(r, ms));

class Query implements PromiseLike<{ data: unknown; error: null }> {
  private op: "select" | "insert" | "update" | "delete" = "select";
  private payload: Record<string, unknown> = {};
  private id?: string;
  private one = false;

  select() {
    return this;
  }
  order() {
    return this;
  }
  insert(row: Record<string, unknown>) {
    this.op = "insert";
    this.payload = row;
    return this;
  }
  update(row: Record<string, unknown>) {
    this.op = "update";
    this.payload = row;
    return this;
  }
  delete() {
    this.op = "delete";
    return this;
  }
  eq(_col: string, value: string) {
    this.id = value;
    return this;
  }
  single() {
    this.one = true;
    return this;
  }

  private async run() {
    await wait();
    let result: unknown = null;
    if (this.op === "select") result = [...state.rows].sort((a, b) => Number(a.created_at) - Number(b.created_at));
    if (this.op === "insert") {
      const row = { ...this.payload, id: crypto.randomUUID?.() ?? String(Date.now()), created_at: Date.now() } as Row;
      state.rows.push(row);
      result = row;
    }
    if (this.op === "update") {
      state.rows = state.rows.map((r) => (r.id === this.id ? { ...r, ...this.payload } : r));
      result = state.rows.find((r) => r.id === this.id) ?? null;
    }
    if (this.op === "delete") state.rows = state.rows.filter((r) => r.id !== this.id);
    save();
    return { data: this.one ? result : result, error: null };
  }

  then<A = { data: unknown; error: null }, B = never>(
    ok?: ((v: { data: unknown; error: null }) => A | PromiseLike<A>) | null,
    fail?: ((e: unknown) => B | PromiseLike<B>) | null,
  ) {
    return this.run().then(ok, fail);
  }
}

const client = {
  auth: {
    async getSession() {
      return { data: { session: state.session }, error: null };
    },
    onAuthStateChange(cb: Listener) {
      listeners.add(cb);
      return { data: { subscription: { unsubscribe: () => listeners.delete(cb) } } };
    },
    async signInWithOtp({ email }: { email: string }) {
      await wait(500);
      // Na demo não há e-mail: entra direto.
      state.session = { user: { id: "demo-user", email, user_metadata: {} } };
      save();
      setTimeout(() => emit("SIGNED_IN"), 900);
      return { data: {}, error: null };
    },
    async signInWithOAuth() {
      await wait(400);
      // Na demo não há Google: entra direto.
      state.session = { user: { id: "demo-user", email: "demo@exemplo.com", user_metadata: {} } };
      save();
      setTimeout(() => emit("SIGNED_IN"), 300);
      return { data: {}, error: null };
    },
    async signOut() {
      state.session = null;
      save();
      emit("SIGNED_OUT");
      return { error: null };
    },
    async updateUser({ data }: { data: Record<string, unknown> }) {
      await wait();
      if (!state.session) return { data: null, error: new Error("no session") };
      const user = { ...state.session.user, user_metadata: { ...state.session.user.user_metadata, ...data } };
      state.session = { user };
      save();
      emit("USER_UPDATED");
      return { data: { user }, error: null };
    },
  },
  from() {
    return new Query();
  },
};

export const isConfigured = true;
export function supabase() {
  return client as never;
}
