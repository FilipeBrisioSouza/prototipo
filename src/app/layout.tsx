import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FrotaOne — Gestão de Frota",
  description: "Gestão inteligente e completa da sua frota.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
