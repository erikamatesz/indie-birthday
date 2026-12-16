import type { Locale } from "./i18n";
import { legalEs } from "./legal-texts/es";
import { legalFr } from "./legal-texts/fr";
import { legalIt } from "./legal-texts/it";
import { legalDe } from "./legal-texts/de";
import { legalEo } from "./legal-texts/eo";


export type LegalDoc = "terms" | "privacy";
export type Block = { h?: string; p?: string[]; list?: string[] };
export type Doc = { title: string; intro: string; blocks: Block[] };

export const LEGAL_DATE = new Date(Date.UTC(2026, 11, 16));

/** E-mail de contato, configurado na Vercel em NEXT_PUBLIC_CONTACT_EMAIL. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || null;

const privacyPt: Doc = {
  title: "Política de Privacidade",
  intro:
    "O Indie Birthday é um caderninho pessoal de aniversários. Esta política explica, em linguagem simples, quais dados o app guarda, para quê e como você pode apagá-los.",
  blocks: [
    {
      h: "1. O que guardamos",
      list: [
        "Da sua conta Google: o e-mail e os dados básicos de perfil que o Google envia no login (nome e foto). Usamos só o e-mail e a identificação da conta, para você entrar.",
        "O que você informa sobre si: data do aniversário (para a contagem regressiva), nome ou apelido e a cor do bolinho.",
        "Suas preferências de idioma e tema.",
        "Os aniversários que você cadastra: nome, dia, mês e, se quiser, ano, cor do cartão, relação, ideias de presente e número de WhatsApp.",
      ],
    },
    {
      h: "2. Para que usamos",
      p: [
        "Só para o app funcionar: mostrar seus aniversários, calcular quantos dias faltam, montar o calendário para impressão e lembrar suas preferências. Não usamos seus dados para publicidade, não criamos perfis e não vendemos nem compartilhamos dados com terceiros para fins comerciais.",
      ],
    },
    {
      h: "3. Quem vê seus dados",
      p: [
        "Cada conta só enxerga os próprios aniversários. O banco de dados tem regras de segurança por linha (RLS) que impedem uma conta de ler ou alterar dados de outra.",
      ],
    },
    {
      h: "4. Onde os dados ficam",
      list: [
        "Supabase: banco de dados e login.",
        "Vercel: hospedagem do site.",
        "Google: autenticação. No momento, entrar com Google é a única forma de acessar o app.",
      ],
      p: ["Esses serviços podem armazenar dados fora do Brasil, seguindo as próprias políticas de segurança e privacidade."],
    },
    {
      h: "5. Cookies e armazenamento no navegador",
      p: [
        "O app não usa cookies de publicidade nem ferramentas de análise. Guardamos no seu navegador apenas o necessário: a sessão de login, o idioma escolhido (cookie \"lang\") e o tema (armazenamento local).",
      ],
    },
    {
      h: "6. Dados de outras pessoas",
      p: [
        "Ao cadastrar aniversários, você guarda informações de outras pessoas, como nome, data e WhatsApp. Use o app para fins pessoais e cadastre apenas o que essas pessoas ficariam confortáveis em ver anotado. O botão de WhatsApp só abre uma conversa no próprio WhatsApp quando você toca nele.",
      ],
    },
    {
      h: "7. Por quanto tempo",
      p: ["Enquanto sua conta existir. Ao apagar um aniversário, ele sai do banco na hora. Ao excluir a conta, tudo é apagado."],
    },
    {
      h: "8. Seus direitos",
      p: [
        "Você pode ver, corrigir e apagar seus dados a qualquer momento dentro do app. Em Configurações, \"Excluir minha conta\" apaga a conta e todos os aniversários de forma definitiva. Esses direitos seguem a Lei Geral de Proteção de Dados (LGPD).",
      ],
    },
    {
      h: "9. Mudanças",
      p: ["Se esta política mudar, a data no topo da página será atualizada."],
    },
  ],
};

const privacyEn: Doc = {
  title: "Privacy Policy",
  intro:
    "Indie Birthday is a personal birthday notebook. This policy explains, in plain language, what data the app keeps, why, and how you can delete it.",
  blocks: [
    {
      h: "1. What we keep",
      list: [
        "From your Google account: your email and the basic profile data Google sends at sign-in (name and photo). We only use the email and account ID so you can sign in.",
        "What you tell us about yourself: your birthday (for the countdown), name or nickname, and cake color.",
        "Your language and theme preferences.",
        "The birthdays you add: name, day, month and, optionally, year, card color, relationship, gift ideas and WhatsApp number.",
      ],
    },
    {
      h: "2. How we use it",
      p: [
        "Only to make the app work: show your birthdays, count the days, build the printable calendar and remember your preferences. We don't use your data for advertising, we don't build profiles, and we don't sell or share data with third parties for commercial purposes.",
      ],
    },
    {
      h: "3. Who can see your data",
      p: [
        "Each account only sees its own birthdays. The database uses row-level security (RLS) rules that stop one account from reading or changing another account's data.",
      ],
    },
    {
      h: "4. Where data is stored",
      list: ["Supabase: database and sign-in.", "Vercel: website hosting.", "Google: authentication. Signing in with Google is currently the only way to access the app."],
      p: ["These services may store data outside your country, under their own security and privacy policies."],
    },
    {
      h: "5. Cookies and browser storage",
      p: [
        "The app uses no advertising cookies or analytics tools. It only keeps what it needs in your browser: your sign-in session, your chosen language (the \"lang\" cookie) and your theme (local storage).",
      ],
    },
    {
      h: "6. Other people's data",
      p: [
        "When you add birthdays, you store information about other people, such as name, date and WhatsApp number. Use the app for personal purposes and only add what those people would be comfortable having written down. The WhatsApp button only opens a chat in WhatsApp itself when you tap it.",
      ],
    },
    {
      h: "7. How long we keep it",
      p: ["For as long as your account exists. A deleted birthday is removed from the database right away. Deleting your account erases everything."],
    },
    {
      h: "8. Your rights",
      p: [
        "You can view, correct and delete your data at any time inside the app. In Settings, \"Delete my account\" permanently erases your account and all your birthdays.",
      ],
    },
    {
      h: "9. Changes",
      p: ["If this policy changes, the date at the top of this page will be updated."],
    },
  ],
};

const termsPt: Doc = {
  title: "Termos de Uso",
  intro: "Ao usar o Indie Birthday, você concorda com estes termos. Eles são curtos de propósito.",
  blocks: [
    {
      h: "1. O serviço",
      p: [
        "O Indie Birthday é um app gratuito para anotar aniversários, ver quanto falta para cada um e imprimir um calendário. Ele é oferecido como está, por um projeto independente, e pode mudar, ficar fora do ar ou ser encerrado.",
      ],
    },
    {
      h: "2. Sua conta",
      p: [
        "No momento, o único meio de entrar no app é uma conta Google. Você é responsável pelo que acontece na sua conta. Mantenha o acesso à sua conta Google em segurança.",
      ],
    },
    {
      h: "3. Uso adequado",
      list: [
        "Use o app para fins pessoais.",
        "Cadastre dados de outras pessoas com bom senso e respeito à privacidade delas.",
        "Não tente acessar dados de outras contas, sobrecarregar o serviço ou usá-lo para algo ilegal.",
      ],
    },
    {
      h: "4. Seus dados",
      p: [
        "O que você cadastra continua sendo seu. Você pode apagar aniversários ou excluir a conta quando quiser. Veja a Política de Privacidade para os detalhes.",
      ],
    },
    {
      h: "5. Sem garantias",
      p: [
        "Fazemos o possível para o app funcionar bem, mas não garantimos que ele estará sempre disponível ou livre de erros. Não nos responsabilizamos por aniversários esquecidos, lembretes que não aparecerem ou perda de dados. Para datas importantes, vale ter um calendário impresso de reserva.",
      ],
    },
    {
      h: "6. Encerramento",
      p: ["Contas usadas para abuso ou para violar estes termos podem ser suspensas ou excluídas."],
    },
    {
      h: "7. Mudanças",
      p: ["Estes termos podem ser atualizados. A data no topo indica a versão em vigor, e continuar usando o app significa aceitar a versão atual."],
    },
  ],
};

const termsEn: Doc = {
  title: "Terms of Use",
  intro: "By using Indie Birthday, you agree to these terms. They are short on purpose.",
  blocks: [
    {
      h: "1. The service",
      p: [
        "Indie Birthday is a free app to note birthdays, see how long until each one and print a calendar. It is provided as is by an independent project, and it may change, go offline or be discontinued.",
      ],
    },
    {
      h: "2. Your account",
      p: ["Right now, a Google account is the only way to sign in to the app. You are responsible for what happens in your account. Keep access to your Google account secure."],
    },
    {
      h: "3. Acceptable use",
      list: [
        "Use the app for personal purposes.",
        "Add other people's data with good judgment and respect for their privacy.",
        "Don't try to access other accounts' data, overload the service or use it for anything illegal.",
      ],
    },
    {
      h: "4. Your data",
      p: ["What you add remains yours. You can delete birthdays or your account at any time. See the Privacy Policy for details."],
    },
    {
      h: "5. No warranties",
      p: [
        "We do our best to keep the app working, but we don't guarantee it will always be available or error-free. We are not responsible for forgotten birthdays, missing reminders or data loss. For important dates, a printed backup calendar is a good idea.",
      ],
    },
    {
      h: "6. Termination",
      p: ["Accounts used for abuse or to break these terms may be suspended or deleted."],
    },
    {
      h: "7. Changes",
      p: ["These terms may be updated. The date at the top shows the current version, and continuing to use the app means you accept it."],
    },
  ],
};

export const LEGAL: Record<LegalDoc, Record<Locale, Doc>> = {
  privacy: { pt: privacyPt, en: privacyEn, es: legalEs.privacy, fr: legalFr.privacy, it: legalIt.privacy, de: legalDe.privacy, eo: legalEo.privacy },
  terms: { pt: termsPt, en: termsEn, es: legalEs.terms, fr: legalFr.terms, it: legalIt.terms, de: legalDe.terms, eo: legalEo.terms },
};
