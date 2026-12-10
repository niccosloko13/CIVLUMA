import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CIVLUMA — Inteligência Municipal",
  description: "Pesquisa, dados públicos e inteligência territorial. Projeto-piloto em São Bernardo do Campo, São Paulo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
