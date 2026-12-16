# Indie Birthday

Um caderninho de aniversários em pixel art. Next.js + Supabase, em português e inglês (detectado pelo navegador; inglês se não for nenhum dos dois), tema claro por padrão e escuro opcional. Idioma e tema ficam nas Configurações e são salvos na conta.

No primeiro acesso o app pede a data de aniversário do usuário e passa a mostrar a contagem regressiva. Essa data fica em `user_metadata.birthday` do Supabase Auth, sem tabela extra.

## 1. Supabase

1. Crie um projeto grátis em [supabase.com](https://supabase.com).
2. Abra **SQL Editor**, cole o conteúdo de [`supabase/schema.sql`](supabase/schema.sql) e rode. Isso cria a tabela `birthdays` com RLS: cada pessoa só vê os próprios aniversários. O arquivo pode ser rodado de novo sem problema: ele só adiciona o que faltar (por exemplo, as colunas `relationship`, `gifts` e `whatsapp`) e converte dados antigos. As mudanças de banco também ficam separadas em `supabase/migrations/`.
3. Em **Authentication > URL Configuration** (para o retorno do login com Google):
   - **Site URL**: o endereço do site na Vercel (ex.: `https://indie-birthday.vercel.app`).
   - **Redirect URLs**: adicione também `http://localhost:3000` para testar localmente.
4. Em **Project Settings > API**, copie a URL do projeto e a *publishable key* (ou a `anon` key).

## 1b. Login com Google

1. No [Google Cloud Console](https://console.cloud.google.com), crie um projeto.
2. Em **Google Auth Platform**: preencha **Branding** (nome do app, e-mail de suporte, logo em `brand/logo-120.png`, página inicial `https://SEU-APP.vercel.app`, política de privacidade `https://SEU-APP.vercel.app/privacy` e termos `https://SEU-APP.vercel.app/terms`), escolha **Audience: External** e publique o app (**Publish app**), para qualquer conta Google poder entrar.
3. Em **Clients > Create client**, tipo **Web application**:
   - **Authorized JavaScript origins**: a URL da Vercel e `http://localhost:3000`.
   - **Authorized redirect URIs**: a *Callback URL* que o Supabase mostra em Authentication > Sign In / Providers > Google (`https://SEU-PROJETO.supabase.co/auth/v1/callback`).
4. Copie o **Client ID** e o **Client secret** para o Supabase, em **Authentication > Sign In / Providers > Google**, ative e salve.
5. Coloque o mesmo **Client ID** na variável `NEXT_PUBLIC_GOOGLE_CLIENT_ID` (no `.env.local` e na Vercel). Com ela, o app usa o botão oficial do Google e a tela de login mostra o domínio do app em vez do `xxxx.supabase.co`. Sem ela, ou se o script do Google não carregar, o app volta para o login por redirecionamento do Supabase.

O app entra só com Google. Contas que antes entravam por link mágico com o mesmo e-mail continuam com os mesmos dados: o Supabase junta as duas formas de login na mesma conta.

## 2. Rodar localmente

```bash
cp .env.example .env.local   # e preencha as duas variáveis
npm install
npm run dev
```

Abra http://localhost:3000.

## 3. Deploy na Vercel

1. Importe o repositório em [vercel.com/new](https://vercel.com/new).
2. Em **Environment Variables**, adicione `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` e `NEXT_PUBLIC_GOOGLE_CLIENT_ID`. Opcional: `NEXT_PUBLIC_CONTACT_EMAIL`, o e-mail de contato mostrado no fim dos Termos e da Política de Privacidade.
3. Deploy. Depois, coloque a URL final em **Site URL** no Supabase (passo 1.3).

## Termos e privacidade

- `/terms`: Termos de Uso. `/privacy`: Política de Privacidade. Os textos ficam em `src/lib/legal.ts`, em português e inglês.
- Em Configurações há **Excluir minha conta**, que chama a função `delete_own_account` do banco (migration `004_excluir_conta.sql`) e apaga a conta com todos os aniversários.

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

## PWA

O app pode ser instalado na tela de início (Android, iPhone/iPad e computador).

- `src/app/manifest.ts`: manifesto (`/manifest.webmanifest`).
- `public/sw.js`: service worker mínimo. Não guarda dados pessoais, só a página `offline.html` e o ícone. Só é registrado em produção.
- `public/icons/`: ícones gerados por `python3 brand/make_icons.py`.
- `/install`: página com o passo a passo ilustrado. No Chrome/Edge mostra o botão "Instalar agora".
