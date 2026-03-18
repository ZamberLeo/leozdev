import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Leonardo Zamberlan — Desenvolvedor de Universos",
  description:
    "Portfolio de Leonardo Zamberlan — Full-Stack Developer, Multi-Artist e IA Developer.",
  openGraph: {
    title: "Leonardo Zamberlan — Desenvolvedor de Universos",
    description: "Full-Stack Developer · Multi-Artist · IA Developer. leozdev.com",
    url: "https://leozdev.com",
    siteName: "leozdev.com",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
