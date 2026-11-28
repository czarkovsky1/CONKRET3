import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// The design file calls for ORLEN Sans, a licensed face; Inter is its named free stand-in.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  // Inter is a variable font: one file covers every weight used (400–800). Listing weights
  // separately broke the dev server's font loading.
});

export const metadata: Metadata = {
  title: "CONKRET – Paliwo do Twojego sukcesu",
  description:
    "Terminowe dostawy paliw płynnych, niezawodna jakość i pełne wsparcie logistyczne. Od 1991 roku.",
  // Test domain: keep it out of search results so it does not compete with conkret.pl.
  // Remove this line when the site should be indexed.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" className={inter.variable}>
      <body className="ns min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
