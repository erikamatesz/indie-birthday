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
    intro:
      "Olá, meu nome é Erika e eu acho terrível ter que recorrer ao Facebook, que é algo que não uso mais há tempos, para lembrar os aniversários das pessoas com as quais eu me importo.",
    blocks: [
      {
        p: [
          "Por isso eu criei o Indie Birthday que é e sempre será gratuito. Ele é um projeto de estudos que eu fiz para testar algumas coisas no Claude Code, no Vercel e no Supabase e... Bom, ficou bonitinho demais para que fosse só meu ;)",
          "Espero que vocês aproveitem o app e lembrem de desejar feliz aniversário a quem vocês amam <3",
        ],
      },
    ],
  },
  en: {
    intro:
      "Hi, my name is Erika, and I think it's awful to have to rely on Facebook, which I stopped using a long time ago, to remember the birthdays of the people I care about.",
    blocks: [
      {
        p: [
          "That's why I created Indie Birthday, which is and always will be free. It's a study project I made to try out a few things with Claude Code, Vercel and Supabase and... well, it turned out way too cute to keep it just for me ;)",
          "I hope you enjoy the app and remember to wish a happy birthday to the people you love <3",
        ],
      },
    ],
  },
  es: {
    intro:
      "Hola, me llamo Erika y me parece terrible tener que recurrir a Facebook, que ya no uso desde hace tiempo, para recordar los cumpleaños de las personas que me importan.",
    blocks: [
      {
        p: [
          "Por eso creé Indie Birthday, que es y siempre será gratis. Es un proyecto de estudio que hice para probar algunas cosas con Claude Code, Vercel y Supabase y... bueno, quedó demasiado bonito como para que fuera solo mío ;)",
          "Espero que disfruten la app y se acuerden de desearle feliz cumpleaños a quienes aman <3",
        ],
      },
    ],
  },
  fr: {
    intro:
      "Bonjour, je m’appelle Erika et je trouve terrible de devoir passer par Facebook, que je n’utilise plus depuis longtemps, pour me souvenir des anniversaires des personnes qui comptent pour moi.",
    blocks: [
      {
        p: [
          "C’est pour ça que j’ai créé Indie Birthday, qui est et sera toujours gratuit. C’est un projet d’apprentissage que j’ai fait pour tester quelques trucs avec Claude Code, Vercel et Supabase et... bon, il est devenu bien trop mignon pour rester rien qu’à moi ;)",
          "J’espère que vous profiterez de l’app et que vous penserez à souhaiter un joyeux anniversaire à ceux que vous aimez <3",
        ],
      },
    ],
  },
  it: {
    intro:
      "Ciao, mi chiamo Erika e trovo terribile dover ricorrere a Facebook, che non uso più da tempo, per ricordare i compleanni delle persone a cui tengo.",
    blocks: [
      {
        p: [
          "Per questo ho creato Indie Birthday, che è e sarà sempre gratuito. È un progetto di studio che ho fatto per provare alcune cose con Claude Code, Vercel e Supabase e... beh, è venuto troppo carino per tenerlo solo per me ;)",
          "Spero che l’app vi piaccia e che vi ricordiate di fare gli auguri di buon compleanno alle persone che amate <3",
        ],
      },
    ],
  },
  de: {
    intro:
      "Hallo, ich heiße Erika und finde es schrecklich, auf Facebook angewiesen zu sein, das ich schon lange nicht mehr benutze, um mich an die Geburtstage der Menschen zu erinnern, die mir wichtig sind.",
    blocks: [
      {
        p: [
          "Deshalb habe ich Indie Birthday gebaut, das kostenlos ist und es immer bleiben wird. Es ist ein Lernprojekt, mit dem ich ein paar Dinge mit Claude Code, Vercel und Supabase ausprobieren wollte, und... na ja, es ist viel zu niedlich geworden, um es nur für mich zu behalten ;)",
          "Ich hoffe, ihr habt Freude an der App und denkt daran, den Menschen, die ihr liebt, alles Gute zum Geburtstag zu wünschen <3",
        ],
      },
    ],
  },
  eo: {
    intro:
      "Saluton, mia nomo estas Erika, kaj mi trovas terure devi uzi Facebook, kiun mi jam delonge ne plu uzas, por memori la naskiĝtagojn de la homoj, kiuj gravas al mi.",
    blocks: [
      {
        p: [
          "Tial mi kreis Indie Birthday, kiu estas kaj ĉiam estos senpaga. Ĝi estas lernoprojekto, kiun mi faris por provi kelkajn aferojn per Claude Code, Vercel kaj Supabase kaj... nu, ĝi fariĝis tro ĉarma por resti nur mia ;)",
          "Mi esperas, ke vi ĝuos la apon kaj memoros deziri feliĉan naskiĝtagon al tiuj, kiujn vi amas <3",
        ],
      },
    ],
  },
};

/** Convite para contato, mostrado acima do e-mail no fim da página Sobre. */
export const ABOUT_CONTACT: Record<Locale, string> = {
  pt: "Quer trocar uma ideia? Me manda um e-mail ;)",
  en: "Want to chat? Send me an email ;)",
  es: "¿Quieres charlar? Mándame un correo ;)",
  fr: "Envie d’échanger ? Écris-moi un e-mail ;)",
  it: "Vuoi fare due chiacchiere? Mandami un’e-mail ;)",
  de: "Lust auf einen Austausch? Schreib mir eine E-Mail ;)",
  eo: "Ĉu vi volas babili? Sendu al mi retmesaĝon ;)",
};

/**
 * E-mail da página Sobre, em base64 para não ficar legível no código da página
 * (robôs que coletam e-mails procuram o texto "nome@dominio"). Ele aparece
 * desenhado como imagem, e o botão ao lado copia o endereço.
 */
export const ABOUT_EMAIL_B64 = "ZXJpa2FjbWJAZ21haWwuY29t";
