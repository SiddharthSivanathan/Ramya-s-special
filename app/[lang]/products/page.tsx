import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ProductsExplorer } from "@/components/ProductsExplorer";
import { getProduct } from "@/data/products";
import { pack } from "@/lib/asset";
import { href, pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang), t = pick(lang);
  return seo(lang, "/products", t("Our Products", "தயாரிப்புகள்"), t("Browse Ramya's Special masala powders, non-vegetarian masalas, garam masala and pure spice powders.", "Ramya's Special மசாலா பொடிகள், அசைவ மசாலாக்கள், கரம் மசாலா, தனி மசாலாத் தூள்கள்."));
}
/** The supplied packs, tallest in the middle: product, image size, width in the line-up. */
const row = ([
  ["turmeric-powder", 512, 926, "w-[18%]"], ["rasam-powder", 666, 1067, "-ml-[2%] w-[22%] z-10"], ["sambar-powder", 795, 1193, "-ml-[2%] w-[26%] z-20"], ["chilli-powder", 586, 1002, "-ml-[2%] w-[21%] z-10"], ["garam-masala", 472, 866, "-ml-[2%] w-[18%]"],
] as const).map(([slug, w, h, cls]) => [getProduct(slug)!, w, h, cls] as const);

export default async function ProductsPage({ params }: Props) {
  const lang = asLang((await params).lang), t = pick(lang);
  return (
    <>
      <div className="wrap grid items-center gap-x-16 gap-y-12 pb-14 pt-32 lg:grid-cols-[1fr_1.25fr] lg:pb-16 lg:pt-36">
        <div>
          <h1 className="type-1 enter text-chilli">{t("Our Products", "எங்கள் தயாரிப்புகள்")}</h1>
          <p className="lede enter mt-6 max-w-[40ch] text-bark-soft">{t("Blends for the dishes you know, and single spices for the ones you make up as you go.", "உங்களுக்குத் தெரிந்த உணவுகளுக்கான மசாலா கலவைகள்; உங்கள் கைப்பக்குவத்துக்கான தனித் தூள்கள்.")}</p>
          <Link href={href(lang, "/products/compare")} className="link mt-7 inline-block">{t("Compare products side by side", "தயாரிப்புகளை ஒப்பிடுக")}</Link>
        </div>
        <div className="enter relative flex items-end justify-center" style={{ "--d": "160ms" } as React.CSSProperties}>
          <span aria-hidden className="absolute inset-x-[4%] bottom-0 h-6 translate-y-1/2 rounded-[50%] bg-bark/25 blur-xl" />
          {row.map(([p, w, h, cls]) => <Image key={p.slug} src={pack(p.pack!)} alt={t(`${p.name.en} pouch`, `${p.name.ta} பை`)} width={w} height={h} preload sizes="(min-width: 1024px) 14vw, 26vw" className={`relative h-auto ${cls}`} />)}
        </div>
      </div>
      <Suspense fallback={<div className="min-h-svh" />}><ProductsExplorer lang={lang} /></Suspense>
    </>
  );
}
