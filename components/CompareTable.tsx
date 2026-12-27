"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { getCategory, getProduct, products, type Product } from "@/data/products";
import { recipesFor } from "@/data/recipes";
import { href, pick, type Lang } from "@/lib/i18n";
import { productMessage, whatsappUrl } from "@/lib/whatsapp";
import { ProductVisual } from "./ProductCard";
import { Pending } from "./ui";

export function CompareTable({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const router = useRouter();
  const pathname = usePathname();
  const raw = useSearchParams().get("items");
  const picked = (raw ?? "sambar-powder,rasam-powder").split(",").map(getProduct).filter((p): p is Product => !!p).slice(0, 3);
  const update = (slugs: string[]) => router.replace(`${pathname}?items=${slugs.join(",")}`, { scroll: false });
  const swap = (i: number, slug: string) => {
    const next = picked.map((p) => p.slug);
    if (slug) next[i] = slug; else next.splice(i, 1);
    update([...new Set(next)]);
  };
  const cols = [0, 1, 2];
  const wait = (label: string) => <Pending>{label}</Pending>;
  const rows: [string, (p: Product) => ReactNode][] = [
    [t("Category", "வகை"), (p) => getCategory(p.category).name[lang]],
    [t("Description", "விவரம்"), (p) => p.short[lang]],
    [t("How to use it", "பயன்படுத்தும் முறை"), (p) => p.use[lang]],
    [t("Used in recipes", "பயன்படும் உணவுகள்"), (p) => <ul>{recipesFor(p.slug).map((r) => <li key={r.slug}><Link className="link my-1 inline-block" href={href(lang, `/recipes/${r.slug}`)}>{r.name[lang]}</Link></li>)}</ul>],
    [t("Ingredients", "சேர்மானங்கள்"), (p) => p.ingredients?.[lang] ?? wait(t("From printed label, to be added", "லேபிளிலிருந்து சேர்க்கப்படும்"))],
    [t("Available sizes", "கிடைக்கும் அளவுகள்"), (p) => p.sizes?.join(", ") ?? wait(t("To be confirmed", "உறுதி செய்யப்படும்"))],
    [t("Pack formats", "பொதி வடிவங்கள்"), (p) => (p.box ? t("Zip pouch, carton", "ஜிப் பை, அட்டைப்பெட்டி") : wait(t("To be confirmed", "உறுதி செய்யப்படும்")))],
  ];
  return (
    <div className="relative overflow-x-auto pb-4" tabIndex={0} role="region" aria-label={t("Product comparison", "தயாரிப்பு ஒப்பீடு")}>
      <table className="w-full min-w-[46rem] table-fixed border-collapse text-left align-top">
        <colgroup><col className="w-[17%]" />{cols.map((c) => <col key={c} />)}</colgroup>
        <thead>
          <tr>
            <td />
            {cols.map((i) => {
              const p = picked[i];
              if (i > picked.length) return <td key={i} />;
              return (
                <th key={i} scope="col" className="p-3 align-top font-normal">
                  {p ? <ProductVisual product={p} lang={lang} sizes="28vw" bare className="group aspect-square" /> : <div className="grid aspect-square place-items-center border border-dashed border-bark/30 p-4 text-center text-bark-soft">{t("Add another product", "மற்றொன்றைச் சேர்க்கவும்")}</div>}
                  <select aria-label={t(`Product ${i + 1}`, `தயாரிப்பு ${i + 1}`)} value={p?.slug ?? ""} onChange={(e) => swap(i, e.target.value)} className="field serif mt-3 text-[1.5rem]!">
                    <option value="">{p ? t("Remove", "நீக்கு") : t("Choose…", "தேர்ந்தெடுக்கவும்…")}</option>
                    {products.filter((x) => x.slug === p?.slug || !picked.includes(x)).map((x) => <option key={x.slug} value={x.slug}>{x.name[lang]}</option>)}
                  </select>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, cell]) => (
            <tr key={label} className="border-t border-bark/20">
              <th scope="row" className="label py-5 pr-4 align-top text-bark-soft">{label}</th>
              {cols.map((i) => <td key={i} className="p-3 py-5 align-top leading-snug">{picked[i] && cell(picked[i])}</td>)}
            </tr>
          ))}
          <tr className="border-t border-bark/20">
            <td />
            {cols.map((i) => <td key={i} className="p-3 py-5">{picked[i] && (
              <div className="flex flex-col gap-2">
                <Link href={href(lang, `/products/${picked[i].slug}`)} className="btn btn-line">{t("View Details", "விவரங்கள்")}</Link>
                <a href={whatsappUrl(productMessage(lang, picked[i].name[lang]))} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{t("WhatsApp Enquiry", "வாட்ஸ்அப் விசாரணை")}</a>
              </div>)}</td>)}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
