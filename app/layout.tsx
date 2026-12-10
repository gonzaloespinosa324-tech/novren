import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOVREN — Streetwear with identity",
  description: "Ropa urbana para todos los días. Descubrí la nueva colección NOVREN.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
