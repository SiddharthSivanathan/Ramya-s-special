"use client";

import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import { categories, getProduct, products, type Category, type CategoryId, type Product } from "@/data/products";
import { photo } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";
import { searchProducts } from "@/lib/search";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";
import { ProductActions, ProductCard, ProductVisual, sizesLine } from "./ProductCard";

const MAX = 3;
type Chapter = { c: Category; list: Product[]; lang: Lang; compare: (p: Product) => ReactNode };

export function ProductsExplorer({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const router = useRouter();
  const pathname = usePathname();
  const param = useSearchParams().get("category");
  const cat = categories.find((c) => c.id === param)?.id ?? "all";
  const [q, setQ] = useState("");
  const [chosen, setChosen] = useState<string[]>([]);
  const found = searchProducts(q).filter((p) => cat === "all" || p.category === cat);

  // The filter lives in the URL so category links and the back button work.
  const setCat = (id: CategoryId | "all") => router.replace(id === "all" ? pathname : `${pathname}?category=${id}`, { scroll: false });
  const flip = (slug: string) => setChosen((c) => (c.includes(slug) ? c.filter((s) => s !== slug) : c.length < MAX ? [...c, slug] : c));
  const compare = (p: Product) => {
    const on = chosen.includes(p.slug);
    return (
      <label className="label inline-flex min-h-11 w-fit cursor-pointer items-center gap-2.5 has-disabled:cursor-default has-disabled:opacity-45">
        <input type="checkbox" checked={on} disabled={!on && chosen.length >= MAX} onChange={() => flip(p.slug)} className="size-5 accent-ember" />
        {t("Compare", "ஒப்பிடுக")}<span className="sr-only">: {p.name[lang]}</span>
      </label>
    );
  };

  return (
    <div>
      <div className="sticky top-[4.25rem] z-20 border-y border-bark/15 bg-cream">
        <div className="wrap flex flex-col gap-x-10 py-2 xl:flex-row xl:items-center xl:justify-between">
          <div role="group" aria-label={t("Filter by category", "வகைப்படி வடிகட்டு")} className="no-bar relative -mx-5 flex overflow-x-auto px-5">
            <button type="button" className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>{t("All", "அனைத்தும்")}</button>
            {categories.map((c) => <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.name[lang]}</button>)}
          </div>
          <label className="relative block shrink-0 xl:w-44">
            <span className="sr-only">{t("Search products", "தயாரிப்புகளைத் தேடுக")}</span>
            <Search className="pointer-events-none absolute left-0 top-1/2 size-5 -translate-y-1/2 text-bark-soft" aria-hidden />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Search by name", "பெயரால் தேடுக")} className="field min-h-11! border-0! pl-8!" />
          </label>
        </div>
      </div>
      <p className="sr-only" role="status">{t(`${found.length} products`, `${found.length} தயாரிப்புகள்`)}</p>

      {q ? (
        <div className="wrap min-h-svh py-14">
          {found.length === 0 ? (
            <>
              <h2 className="type-1">{t(`No product matches “${q}”`, `“${q}” க்கு பொருந்தும் தயாரிப்பு இல்லை`)}</h2>
              <button type="button" className="btn btn-line mt-8" onClick={() => { setQ(""); setCat("all"); }}>{t("Show all products", "அனைத்தையும் காட்டு")}</button>
            </>
          ) : (
            <ul>
              {found.map((p) => (
                <li key={p.slug} className="group grid grid-cols-[6rem_1fr] items-center gap-x-6 gap-y-4 border-b border-bark/20 py-5 lg:grid-cols-[9rem_1fr_auto]">
                  <ProductVisual product={p} lang={lang} sizes="150px" bare className="aspect-square" />
                  <div><h2 className="type-2"><Link href={href(lang, `/products/${p.slug}`)}>{p.name[lang]}</Link></h2><p className="mt-1.5 text-bark-soft">{p.short[lang]}</p></div>
                  <div className="col-span-2 flex flex-wrap items-center gap-4 lg:col-span-1">{compare(p)}<ProductActions product={p} lang={lang} /></div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        categories.filter((c) => cat === "all" || c.id === cat).map((c) => (
          <section key={c.id} aria-labelledby={`c-${c.id}`}><Shelf c={c} list={products.filter((p) => p.category === c.id)} lang={lang} compare={compare} /></section>
        ))
      )}

      {chosen.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-bark/15 bg-cream">
          <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-3 pr-20">
            <p className="label min-w-0 flex-1" role="status">{chosen.map((s) => getProduct(s)!.name[lang]).join(", ")}</p>
            <button type="button" className="link min-h-11" onClick={() => setChosen([])}>{t("Clear", "நீக்கு")}</button>
            <Link href={`${href(lang, "/products/compare")}?items=${chosen.join(",")}`} className="btn btn-primary">{t(`Compare ${chosen.length} of ${MAX}`, `ஒப்பிடுக (${chosen.length}/${MAX})`)}</Link>
          </div>
        </div>
      )}
    </div>
  );
}

/** One shelf per category. The arrangement follows how many products stand on it. */
function Shelf({ c, list, lang, compare }: Chapter) {
  const t = pick(lang), url = (p: Product) => href(lang, `/products/${p.slug}`);
  const soon = list.length === 0, panel = "rounded-[1.75rem] bg-sand lg:rounded-[2.5rem]";
  const words = (p: Product, long = false) => (
    <div>
      <h3 className="type-2"><Link href={url(p)}>{p.name[lang]}</Link></h3>
      <p className="mt-3 max-w-[44ch] text-bark-soft">{long ? p.overview[lang] : p.short[lang]}</p><p className="label mt-3 text-bark-soft">{sizesLine(p, lang)}</p>
      <div className="mt-6"><ProductActions product={p} lang={lang} /></div><div className="mt-2">{compare(p)}</div>
    </div>
  );
  return (
    <div className="wrap py-12 lg:py-16">
      <div className="mb-9 grid gap-x-12 gap-y-3 lg:mb-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <h2 id={`c-${c.id}`} className="type-2 text-chilli">{c.name[lang]}</h2>
        {!soon && <p className="max-w-[46ch] text-bark-soft lg:justify-self-end">{c.text[lang]}</p>}
      </div>
      {soon ? (
        <div className={`relative flex min-h-[22rem] items-end overflow-hidden p-6 lg:min-h-[26rem] lg:p-10 ${panel}`}>
          <Image src={photo(c.photo)} alt="" fill sizes="(min-width: 1024px) 90vw, 96vw" className="object-cover" />
          <a href={whatsappUrl(generalMessage(lang))} target="_blank" rel="noopener noreferrer" className="btn btn-light relative">{t("Ask on WhatsApp", "வாட்ஸ்அப்பில் கேளுங்கள்")}</a>
        </div>
      ) : list.length > 2 ? (
        <ul className={`grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:gap-x-10 ${list.length === 3 ? "lg:grid-cols-3" : "xl:grid-cols-4"}`}>
          {list.map((p) => <li key={p.slug}><ProductCard product={p} lang={lang} visual={list.some((x) => x.pack) ? "aspect-square" : "aspect-[5/3]"} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" extra={<div className="mt-1">{compare(p)}</div>} /></li>)}
        </ul>
      ) : (
        <ul className={`grid gap-5 ${list.length === 2 ? "xl:grid-cols-2" : ""}`}>
          {list.map((p) => (
            <li key={p.slug} className={`group grid items-center gap-x-8 gap-y-8 px-5 py-9 sm:grid-cols-[1fr_1.1fr] sm:p-9 ${list.length === 1 ? "lg:gap-x-20 lg:px-20 lg:py-14" : ""} ${panel}`}>
              <Link href={url(p)} tabIndex={-1} aria-hidden data-cursor={t("View", "காண்க")} className="block"><ProductVisual product={p} lang={lang} sizes={list.length === 1 ? "(min-width: 640px) 42vw, 90vw" : "(min-width: 1280px) 22vw, (min-width: 640px) 42vw, 90vw"} className={`mx-auto w-full ${list.length === 1 ? "aspect-[6/5] max-w-[32rem]" : "aspect-[4/5] max-sm:aspect-square"}`} /></Link>
              {words(p, list.length === 1)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
