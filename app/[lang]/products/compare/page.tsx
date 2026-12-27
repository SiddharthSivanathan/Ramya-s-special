import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CompareTable } from "@/components/CompareTable";
import { href, pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang), t = pick(lang);
  return seo(lang, "/products/compare", t("Compare Products", "தயாரிப்புகளை ஒப்பிடுக"), t("Compare up to three Ramya's Special masalas by use, recipes, ingredients and pack sizes.", "மூன்று தயாரிப்புகள் வரை ஒப்பிட்டுப் பாருங்கள்."));
}
export default async function ComparePage({ params }: Props) {
  const lang = asLang((await params).lang), t = pick(lang);
  return (
    <div className="wrap pb-24 pt-36 lg:pt-44">
      <Link href={href(lang, "/products")} className="link inline-block">{t("Our Products", "தயாரிப்புகள்")}</Link>
      <h1 className="type-display mt-6">{t("Compare products", "தயாரிப்புகளை ஒப்பிடுக")}</h1>
      <p className="lede mb-10 mt-4 max-w-[50ch] text-bark-soft">{t("Choose up to three.", "மூன்று வரை தேர்ந்தெடுக்கலாம்.")}</p>
      <Suspense fallback={<div className="min-h-svh" />}><CompareTable lang={lang} /></Suspense>
    </div>
  );
}
