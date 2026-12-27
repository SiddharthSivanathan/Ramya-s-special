import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Product } from "@/data/products";
import { pack, photo } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";
import { spiceOf } from "@/lib/spice";
import { productMessage, whatsappUrl } from "@/lib/whatsapp";
import { SocialIcon } from "./ui";

/** The pouch in front of the logo's bean shape, filled with its spice. Where no pack shot exists yet, the bean shows the dish or the raw spice. */
export function ProductVisual({ product: p, lang, sizes, className = "", bare = false }: { product: Product; lang: Lang; sizes: string; className?: string; bare?: boolean }) {
  const t = pick(lang);
  return (
    <div className={`relative ${className}`}>
      <div className={`bean-mask absolute inset-x-0 aspect-[2/1] overflow-hidden transition-transform duration-1000 ease-out-soft group-hover:scale-[1.04] ${p.pack ? "bottom-[8%]" : "bottom-1/2 translate-y-1/2"}`}>
        <Image src={photo(p.pack ? spiceOf(p) : p.category === "pure" ? p.texture : p.photos[0])} alt={p.pack ? "" : t(`${p.name.en}: ingredient or dish photograph`, `${p.name.ta}: உணவுப் புகைப்படம்`)} fill sizes={sizes} className="object-cover" />
      </div>
      {p.pack && <Image src={pack(p.pack)} alt={t(`${p.name.en} pouch`, `${p.name.ta} பை`)} width={795} height={1193} sizes={sizes}
        className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto max-w-none drop-shadow-[0_16px_18px_rgb(29_18_12/0.35)] transition-transform duration-700 ease-out-soft group-hover:-translate-y-2" />}
      {!p.pack && !bare && <span className="absolute inset-x-0 bottom-0 mx-auto w-fit rounded-full border border-bark/25 bg-cream px-4 py-1 text-[0.92rem] font-medium text-bark-soft">{t("Pack photo to follow", "பொதிப் படம் விரைவில்")}</span>}
    </div>
  );
}

export const sizesLine = (p: Product, lang: Lang) => pick(lang)("Pack sizes: ", "பொதி அளவுகள்: ") + (p.sizes?.join(", ") ?? pick(lang)("to be confirmed", "உறுதி செய்யப்படும்"));

export function ProductActions({ product: p, lang, dark = false }: { product: Product; lang: Lang; dark?: boolean }) {
  const t = pick(lang);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link href={href(lang, `/products/${p.slug}`)} data-magnetic className={`btn ${dark ? "btn-light" : "btn-primary"}`}>{t("View Details", "விவரங்கள்")}<span className="sr-only">: {p.name[lang]}</span></Link>
      <a href={whatsappUrl(productMessage(lang, p.name[lang]))} target="_blank" rel="noopener noreferrer" className={`btn ${dark ? "btn-ghost" : "btn-line"}`}><SocialIcon name="whatsapp" />{t("WhatsApp Enquiry", "வாட்ஸ்அப் விசாரணை")}<span className="sr-only">: {p.name[lang]}</span></a>
    </div>
  );
}

export function ProductCard({ product: p, lang, sizes = "(min-width: 1024px) 24vw, (min-width: 640px) 44vw, 90vw", visual = "aspect-square", extra }: { product: Product; lang: Lang; sizes?: string; visual?: string; extra?: ReactNode }) {
  const t = pick(lang), url = href(lang, `/products/${p.slug}`);
  return (
    <article className="group flex h-full flex-col">
      <Link href={url} tabIndex={-1} aria-hidden data-cursor={t("View", "காண்க")}><ProductVisual product={p} lang={lang} sizes={sizes} className={visual} /></Link>
      <h3 className="type-3 mt-6"><Link href={url}>{p.name[lang]}</Link></h3>
      <p className="mt-2 leading-snug opacity-80">{p.short[lang]}</p>
      <p className="label mt-2 opacity-75">{sizesLine(p, lang)}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <Link href={url} className="link">{t("View Details", "விவரங்கள்")}<span className="sr-only">: {p.name[lang]}</span></Link>
        <a href={whatsappUrl(productMessage(lang, p.name[lang]))} target="_blank" rel="noopener noreferrer" title={t("WhatsApp Enquiry", "வாட்ஸ்அப் விசாரணை")} aria-label={`${t("WhatsApp Enquiry", "வாட்ஸ்அப் விசாரணை")}: ${p.name[lang]}`}
          className="grid size-11 place-items-center rounded-full border border-current/40 transition-colors hover:border-leaf hover:bg-leaf hover:text-white"><SocialIcon name="whatsapp" /></a>
      </div>
      {extra}
    </article>
  );
}
