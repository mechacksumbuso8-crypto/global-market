import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GLOBAL MARKET | Le commerce international sans frontières",
  description:
    "Découvrez des produits physiques et numériques proposés par des vendeurs du monde entier.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
