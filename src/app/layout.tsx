import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Matheus Vicente | Desenvolvedor Web",
  description: "Portfólio profissional de Matheus Vicente — Desenvolvedor Web focado em React, Next.js, JavaScript, PHP e SQL.",
  keywords: ["Matheus Vicente", "Desenvolvedor Web", "Frontend", "Fullstack", "React", "Next.js", "PHP", "SQL", "Portfólio"],
  authors: [{ name: "Matheus Vicente", url: "https://github.com/matheusvicente-dev" }],
  openGraph: {
    title: "Matheus Vicente | Desenvolvedor Web",
    description: "Portfólio profissional e projetos de Matheus Vicente.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-300">
        {children}
      </body>
    </html>
  );
}

