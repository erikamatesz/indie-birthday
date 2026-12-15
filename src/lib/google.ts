// Login com Google sem passar pelo domínio do Supabase.
// O app manda a pessoa direto ao Google (OpenID Connect, response_type=id_token) e o Google
// devolve para o próprio app; aí o token vai para o Supabase com signInWithIdToken.
// Por isso a tela do Google mostra o domínio do app, e o botão pode ter o visual do app.

import { supabase } from "./supabase";

/** Client ID do Google Cloud. Sem ele, o app usa o login por redirecionamento do Supabase. */
export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

const KEY = "indie-google-login";
const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";

/** Endereço de volta; precisa estar em "Authorized redirect URIs" no Google Cloud. */
export const googleRedirectUri = () => `${window.location.origin}/`;

function random(bytes = 24) {
  return btoa(
    String.fromCharCode(...crypto.getRandomValues(new Uint8Array(bytes))),
  )
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function sha256Hex(text: string) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Vai para a tela do Google. O nonce original fica guardado; o Google recebe o hash. */
export async function startGoogleLogin(hl: string) {
  const nonce = random();
  const state = random(16);
  sessionStorage.setItem(KEY, JSON.stringify({ nonce, state }));
  const params = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: googleRedirectUri(),
    response_type: "id_token",
    response_mode: "fragment",
    scope: "openid email profile",
    nonce: await sha256Hex(nonce),
    state,
    prompt: "select_account",
    hl,
  });
  const url = new URL(AUTH_URL);
  url.search = params.toString();
  window.location.assign(url);
}

let pending: Promise<string | null> | null = null;

/**
 * Na volta do Google (#id_token=...&state=...), entra no Supabase.
 * Devolve uma mensagem de erro, ou null. Roda uma vez só por carregamento.
 */
export function finishGoogleLogin(): Promise<string | null> {
  return (pending ??= (async () => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const idToken = hash.get("id_token");
    const error = hash.get("error");
    if (!idToken && !error) return null;

    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
    const saved = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if (error) return error === "access_denied" ? null : error;

    const { nonce, state } = saved
      ? (JSON.parse(saved) as { nonce: string; state: string })
      : { nonce: "", state: "" };
    if (!state || state !== hash.get("state")) return "invalid_state";

    const res = await supabase().auth.signInWithIdToken({
      provider: "google",
      token: idToken!,
      nonce,
    });
    if (res.error) console.error("signInWithIdToken", res.error);
    return res.error?.message ?? null;
  })());
}
