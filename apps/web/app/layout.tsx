import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CIVLUMA | Inteligência Pública",
  description: "Plataforma de pesquisa, dados e inteligência municipal.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
