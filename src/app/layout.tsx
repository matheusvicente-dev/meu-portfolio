import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_URL = "https://meu-portfolio-matz2.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Matheus Vicente — Desenvolvedor Web Fullstack",
  description:
    "Portfólio de Matheus Vicente: sistemas web em produção com TypeScript, React, Next.js, TanStack Start, Supabase, PostgreSQL/PostGIS, Python e Segurança Web (AppSec & LGPD).",
  keywords: [
    "Matheus Vicente",
    "Desenvolvedor Web Fullstack",
    "TypeScript",
    "React",
    "Next.js",
    "TanStack Start",
    "Supabase",
    "PostgreSQL",
    "PostGIS",
    "Python",
    "AppSec",
    "LGPD",
  ],
  authors: [
    {
      name: "Matheus Vicente dos Santos Pinto",
      url: "https://github.com/matheusvicente-dev",
    },
  ],
  openGraph: {
    title: "Matheus Vicente — Desenvolvedor Web Fullstack",
    description:
      "Projetos reais em produção, arquitetura de dados geoespaciais, segurança web e ferramentas desktop em Python.",
    url: SITE_URL,
    siteName: "Matheus Vicente",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/projects/pizzaria-capricho.png",
        width: 1280,
        height: 800,
        alt: "Pizzaria Capricho — plataforma fullstack em produção por Matheus Vicente",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matheus Vicente — Desenvolvedor Web Fullstack",
    description:
      "Sistemas web em produção com TypeScript, React, Next.js, TanStack Start, Supabase/PostGIS e Python.",
    images: ["/images/projects/pizzaria-capricho.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${bricolage.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink font-sans antialiased flex flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:border-[1.5px] focus:border-ink focus:bg-folder focus:text-ink focus:font-medium focus:shadow-tactile-sm"
        >
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
