import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-display", display: "swap" });
const text = Newsreader({ subsets: ["latin"], axes: ["opsz"], variable: "--font-text", display: "swap", adjustFontFallback: false, fallback: ["Newsreader Fallback", "Georgia", "serif"] });

// Na Vercel o endereço vem pronto; SITE_URL só é preciso com domínio próprio.
const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3101");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dra. Andréa Gonçalves, biomédica esteta em Itabuna (proposta de site)",
  description:
    "Proposta de site para a Dra. Andréa Gonçalves: estética facial, corporal e capilar em Itabuna, sempre a partir de uma avaliação.",
  // Demonstração: fora dos buscadores até a cliente aprovar.
  robots: { index: false, follow: false },
};

export const viewport = { themeColor: "#f5eef1" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
