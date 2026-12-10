import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CIVLUMA — Pesquisa, Dados e Inteligência Municipal",
  description: "Observatório municipal, pesquisa presencial e digital, dados públicos e inteligência territorial. Projeto-piloto em São Bernardo do Campo, São Paulo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
