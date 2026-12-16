import type { Metadata, Viewport } from "next";
import { Jersey_15, Pixelify_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { RegisterSW } from "@/components/RegisterSW";

// Fonte pixel só para títulos
const jersey = Jersey_15({
  variable: "--font-jersey",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

// Reserva pixel para letras que a Jersey 15 não tem (ĝ, ĉ, ŝ, ĵ, ĥ do esperanto).
// Só baixa quando uma dessas letras aparece, por causa do unicode-range.
const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  weight: "500",
  subsets: ["latin-ext"],
  preload: false,
});

// Fonte de leitura para todo o resto
const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Indie Birthday",
  description: "Um caderninho de aniversários em pixel art. / A tiny pixel art birthday notebook.",
  applicationName: "Indie Birthday",
  // Tela de início do iPhone: ícone próprio e abertura em tela cheia.
  appleWebApp: { capable: true, title: "Indie Birthday", statusBarStyle: "default" },
  icons: { apple: "/icons/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#fff8ec" };

// Aplica o tema salvo antes da primeira pintura, sem piscar.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${jersey.variable} ${pixelify.variable} ${grotesk.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh antialiased">
        {children}
        <RegisterSW />
      </body>
    </html>
  );
}
