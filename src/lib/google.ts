// Login com o botão oficial do Google (Google Identity Services).
// O Google confirma a conta no próprio site e o app entrega o token ao Supabase,
// então a tela do Google mostra o domínio do app, não o do Supabase.

/** Client ID do Google Cloud. Sem ele, o app usa o login por redirecionamento do Supabase. */
export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

export type GoogleCredential = { credential: string };

type GsiButtonOptions = {
  type?: "standard" | "icon";
  theme?: "outline" | "filled_blue" | "filled_black";
  size?: "large" | "medium" | "small";
  text?: "signin_with" | "signup_with" | "continue_with" | "signin";
  shape?: "rectangular" | "pill" | "circle" | "square";
  logo_alignment?: "left" | "center";
  width?: number;
  locale?: string;
};

export type Gsi = {
  initialize(o: {
    client_id: string;
    callback: (r: GoogleCredential) => void;
    nonce?: string;
    ux_mode?: "popup" | "redirect";
    use_fedcm_for_button?: boolean;
    auto_select?: boolean;
    itp_support?: boolean;
  }): void;
  renderButton(el: HTMLElement, o: GsiButtonOptions): void;
  disableAutoSelect(): void;
};

declare global {
  interface Window {
    google?: { accounts: { id: Gsi } };
  }
}

const SRC = "https://accounts.google.com/gsi/client";
let loading: Promise<Gsi> | null = null;

/** Carrega o script do Google uma vez só. */
export function loadGsi(): Promise<Gsi> {
  if (window.google?.accounts?.id) return Promise.resolve(window.google.accounts.id);
  loading ??= new Promise<Gsi>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    s.onload = () => (window.google?.accounts?.id ? resolve(window.google.accounts.id) : reject(new Error("gsi")));
    s.onerror = () => {
      loading = null;
      s.remove();
      reject(new Error("Não foi possível carregar o login do Google."));
    };
    document.head.appendChild(s);
  });
  return loading;
}

/** Nonce: o Google recebe o hash SHA-256, o Supabase recebe o valor original e confere. */
export async function makeNonce() {
  const raw = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24))));
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
  const hashed = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return { raw, hashed };
}
