import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Secretaria Municipal de Esportes — Paudalho/PE",
    template: "%s | Esportes Paudalho",
  },
  description:
    "Portal institucional da Secretaria Municipal de Esportes de Paudalho, Pernambuco. Notícias, projetos, eventos e competições esportivas.",
  applicationName: "Esportes Paudalho",
  appleWebApp: {
    capable: true,
    title: "Esportes Paudalho",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a2456",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}