// Sem next/link de propósito: o componente também roda na demo estática.

/** Links "Sobre · Termos · Privacidade" para rodapés. */
export function LegalLinks({
  t,
  className = "",
}: {
  t: { about: string; installNav: string; terms: string; privacy: string };
  className?: string;
}) {
  return (
    <nav className={`flex flex-wrap gap-2 text-sm text-ink-soft ${className}`}>
      <a href="/about" className="underline hover:text-pink-ink">
        {t.about}
      </a>
      <span aria-hidden="true">·</span>
      <a href="/install" className="underline hover:text-pink-ink">
        {t.installNav}
      </a>
      <span aria-hidden="true">·</span>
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
