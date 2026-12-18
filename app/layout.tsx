import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import type { Locale } from "@/lib/content";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

const metadataByLocale: Record<Locale, { title: string; description: string; openGraphLocale: string }> = {
  es: {
    title: "Finnexprience — Vive la Finlandia auténtica",
    description: "Descubre la Finlandia auténtica: cabañas, sauna, naturaleza, archipiélago y experiencias locales.",
    openGraphLocale: "es_ES"
  },
  en: {
    title: "Finnexprience — Don’t just visit Finland. Live it.",
    description: "Lake saunas, cottages, archipelago, nature and small places that turn a trip into a lasting memory.",
    openGraphLocale: "en_GB"
  },
  fi: {
    title: "Finnexprience — Älä vain vieraile Suomessa. Koe se.",
    description: "Järvisaunat, mökit, saaristo, luonto ja pienet paikat, jotka tekevät matkasta muiston.",
    openGraphLocale: "fi_FI"
  }
};

async function getLocale(): Promise<Locale> {
  const locale = (await headers()).get("x-locale");
  return locale === "fi" || locale === "en" ? locale : "es";
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { title, description, openGraphLocale } = metadataByLocale[locale];
  return {
    title,
    description,
    metadataBase: new URL("https://finnexprience.vercel.app"),
    openGraph: { title, description, locale: openGraphLocale, type: "website" }
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return <html lang={locale}><body className={`${manrope.variable} ${playfair.variable}`}>{children}</body></html>;
}
