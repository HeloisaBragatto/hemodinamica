import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { hemodinamica } from "@/lib/hemodinamica";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sistema de Hemodinâmica",
    template: `%s | ${hemodinamica.name}`,
  },
  description:
    "Plataforma especializada para suporte ao setor de Hemodinâmica. Otimiza fluxos clínicos, aumenta a precisão operacional e melhora a gestão de procedimentos cardiovasculares.",
  alternates: {
    canonical: `${hemodinamica.url}`,
  },
  openGraph: {
    title: `Sistema de Hemodinâmica | ${hemodinamica.name}`,
    description:
      "Plataforma integrada para apoio ao setor de Hemodinâmica, oferecendo eficiência, rastreabilidade e segurança nos processos assistenciais.",
    url: `${hemodinamica.url}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
