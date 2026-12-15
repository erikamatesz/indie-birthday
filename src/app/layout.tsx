import type { Metadata, Viewport } from "next";
import { Jersey_15, Space_Grotesk } from "next/font/google";
import "./globals.css";

// Fonte pixel só para títulos
const jersey = Jersey_15({
  variable: "--font-jersey",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

// Fonte de leitura para todo o resto
const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Indie Birthday",
  description: "Um caderninho de aniversários em pixel art. / A tiny pixel art birthday notebook.",
};

export const viewport: Viewport = { themeColor: "#1b1530" };

// Aplica o tema salvo antes da primeira pintura, sem piscar.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${jersey.variable} ${grotesk.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
