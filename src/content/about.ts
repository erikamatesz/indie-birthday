import type { Locale } from "@/lib/i18n";
import type { Doc } from "@/lib/legal";

/**
 * Conteúdo da página Sobre (/about).
 *
 * Como editar:
 * - "intro" é o parágrafo grande do começo (opcional).
 * - Cada item de "blocks" é uma seção: "h" é o subtítulo (opcional),
 *   "p" são parágrafos e "list" são itens com marcador. Todos opcionais.
 * - O título vem do botão "Sobre" de cada idioma; para trocar, preencha "title".
 * - Escreva só nos idiomas que quiser. Quem usa um idioma sem texto vê o
 *   português e, se ele também estiver vazio, o inglês.
 */
export const ABOUT: Partial<Record<Locale, Partial<Doc>>> = {
  pt: {
    intro: "Escreva aqui uma apresentação curta do Indie Birthday.",
    blocks: [
      {
        h: "Um subtítulo",
        p: ["Um parágrafo sobre o projeto. Pode ter quantos parágrafos quiser."],
      },
      {
        h: "Outra seção",
        list: ["Um item com marcador", "Outro item"],
      },
    ],
  },
};
