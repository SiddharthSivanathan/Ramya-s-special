import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Serif, Manrope, Mukta_Malar, Noto_Serif_Tamil } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { JsonLd } from "@/components/ui";
import { isLang, LANGS } from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-instrument", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap", preload: false });
// Instrument Serif, Manrope and DM Sans have no Tamil letters, so Tamil falls through to these two.
const serifTamil = Noto_Serif_Tamil({ subsets: ["tamil"], variable: "--font-noto-serif-tamil", display: "swap", preload: false });
const mukta = Mukta_Malar({ subsets: ["tamil"], weight: ["400", "500", "600"], variable: "--font-mukta", display: "swap", preload: false });

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const viewport: Viewport = { themeColor: "#f7f0e3" };
export const metadata: Metadata = { metadataBase: new URL(site.url) };

export default async function RootLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`${instrument.variable} ${manrope.variable} ${dm.variable} ${serifTamil.variable} ${mukta.variable}`}>
      <body>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <Motion />
        <FloatingWhatsApp lang={lang} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/brand/ramyas-logo.svg`,
          ...(site.email && { email: site.email }), ...(site.phone && { telephone: site.phone }), sameAs: Object.values(site.socials).filter(Boolean) }} />
      </body>
    </html>
  );
}
