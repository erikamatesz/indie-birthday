/**
 * Guarda só os dígitos com código do país.
 * Número brasileiro digitado sem o 55 (10 ou 11 dígitos, com DDD) ganha o 55.
 */
export function normalizeWhatsapp(input: string): string | null {
  const hasPlus = input.trim().startsWith("+");
  let digits = input.replace(/\D/g, "");
  if (!digits) return null;
  if (!hasPlus && (digits.length === 10 || digits.length === 11)) digits = "55" + digits;
  return digits.length >= 8 && digits.length <= 15 ? digits : "invalid";
}

export function whatsappLink(digits: string, text?: string) {
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** Exibe +55 11 91234-5678 quando for número brasileiro; senão, +dígitos. */
export function formatWhatsapp(digits: string) {
  const m = digits.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `+55 ${m[1]} ${m[2]}-${m[3]}` : `+${digits}`;
}
