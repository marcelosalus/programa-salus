import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Programa Salus — Mais que um filtro",
  description:
    "Um programa simples de consciência sobre água, propósito e crescimento pessoal. Salus.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
