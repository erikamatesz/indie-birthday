// Sem next/link de propósito: o componente também roda na demo estática.

/** Links "Termos · Privacidade" para rodapés. */
export function LegalLinks({
  t,
  className = "",
}: {
  t: { terms: string; privacy: string };
  className?: string;
}) {
  return (
    <nav className={`flex gap-2 text-sm text-ink-soft ${className}`}>
      <a href="/terms" className="underline hover:text-pink-ink">
        {t.terms}
      </a>
      <span aria-hidden="true">·</span>
      <a href="/privacy" className="underline hover:text-pink-ink">
        {t.privacy}
      </a>
    </nav>
  );
}
