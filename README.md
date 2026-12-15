# Indie Birthday

Um caderninho de aniversários em pixel art. Next.js + Supabase, em português e inglês (detectado pelo navegador; inglês se não for nenhum dos dois), tema claro por padrão e escuro opcional. Idioma e tema ficam nas Configurações e são salvos na conta.

No primeiro acesso o app pede a data de aniversário do usuário e passa a mostrar a contagem regressiva. Essa data fica em `user_metadata.birthday` do Supabase Auth, sem tabela extra.

## 1. Supabase

1. Crie um projeto grátis em [supabase.com](https://supabase.com).
2. Abra **SQL Editor**, cole o conteúdo de [`supabase/schema.sql`](supabase/schema.sql) e rode. Isso cria a tabela `birthdays` com RLS: cada pessoa só vê os próprios aniversários. O arquivo pode ser rodado de novo sem problema: ele só adiciona o que faltar (por exemplo, as colunas `relationship`, `gifts` e `whatsapp`) e converte dados antigos. As mudanças de banco também ficam separadas em `supabase/migrations/`.
3. Em **Authentication > URL Configuration**:
   - **Site URL**: o endereço do site na Vercel (ex.: `https://indie-birthday.vercel.app`).
   - **Redirect URLs**: adicione também `http://localhost:3000` para testar localmente.
4. Em **Project Settings > API**, copie a URL do projeto e a *publishable key* (ou a `anon` key).

> O e-mail embutido do Supabase tem limite baixo de envios por hora. Para uso real, configure um SMTP próprio em Authentication > Emails.

## 1b. Login com Google

1. No [Google Cloud Console](https://console.cloud.google.com), crie um projeto.
2. Em **Google Auth Platform**: preencha **Branding** (nome do app e e-mail de suporte), escolha **Audience: External** e publique o app (**Publish app**), para qualquer conta Google poder entrar.
3. Em **Clients > Create client**, tipo **Web application**:
   - **Authorized JavaScript origins**: a URL da Vercel e `http://localhost:3000`.
   - **Authorized redirect URIs**: a *Callback URL* que o Supabase mostra em Authentication > Sign In / Providers > Google (`https://SEU-PROJETO.supabase.co/auth/v1/callback`).
4. Copie o **Client ID** e o **Client secret** para o Supabase, em **Authentication > Sign In / Providers > Google**, ative e salve.

Contas que já entravam por link mágico com o mesmo e-mail continuam com os mesmos dados: o Supabase junta as duas formas de login.

## 2. Rodar localmente

```bash
cp .env.example .env.local   # e preencha as duas variáveis
npm install
npm run dev
```

Abra http://localhost:3000.

## 3. Deploy na Vercel

1. Importe o repositório em [vercel.com/new](https://vercel.com/new).
2. Em **Environment Variables**, adicione `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
3. Deploy. Depois, coloque a URL final em **Site URL** no Supabase (passo 1.3).

## Estrutura

- `src/components/Board.tsx`: tela principal com os aniversários de hoje e os próximos.
- `src/components/MyBirthday.tsx`: pede a data do usuário e mostra a contagem regressiva (ou os parabéns).
- `src/components/BirthdayDetail.tsx`: ficha que abre ao clicar num cartão (relação, presentes e WhatsApp).
- `src/components/BirthdayDialog.tsx`: criar, editar e apagar.
- `src/lib/relationships.ts`: lista de relações em PT e EN.
- `src/lib/whatsapp.ts`: normaliza o número (adiciona 55 a números brasileiros com DDD) e monta o link `wa.me`.
- `src/components/PixelCake.tsx`: o bolo em pixel art, desenhado a partir de um mapa de caracteres.
- `src/lib/i18n.ts`: todos os textos em PT e EN.
- `src/lib/birthday.ts`: cálculo do próximo aniversário (29/02 vira 28/02 em anos não bissextos).
