"use client";

import { Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type RefObject } from "react";
import { getCategory } from "@/data/products";
import { pack, photo } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";
import { searchProducts, searchRecipes } from "@/lib/search";

export function SearchDialog({ ref, lang }: { ref: RefObject<HTMLDialogElement | null>; lang: Lang }) {
  const t = pick(lang);
  const [q, setQ] = useState("");
  const close = () => ref.current?.close();
  const found = searchProducts(q);
  const dishes = q.trim() ? searchRecipes(q) : [];
  return (
    <dialog ref={ref} aria-label={t("Search", "தேடல்")} onClick={(e) => e.target === e.currentTarget && close()} onClose={() => setQ("")}
      className="h-dvh w-full bg-transparent backdrop:bg-bark/60">
      <div className="max-h-dvh overflow-y-auto bg-cream text-bark">
        <div className="wrap py-6 lg:py-9">
          <div className="flex items-center gap-3 border-b border-bark pb-2">
            <Search className="size-6 shrink-0" aria-hidden />
            <input autoFocus type="search" value={q} onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); close(); } }} aria-label={t("Search products and recipes", "தயாரிப்புகள், சமையல் குறிப்புகளைத் தேடுக")}
              placeholder={t("Sambar, chicken, turmeric…", "சாம்பார், சிக்கன், மஞ்சள்…")}
              className="serif min-w-0 flex-1 bg-transparent py-2 text-[clamp(1.8rem,1.2rem+3vw,4rem)] leading-tight outline-none placeholder:text-bark-soft/70 [&::-webkit-search-cancel-button]:hidden" />
            <button type="button" onClick={close} aria-label={t("Close search", "தேடலை மூடு")} className="grid size-11 place-items-center rounded-full hover:bg-sand"><X aria-hidden /></button>
          </div>
          <p className="sr-only" role="status">{t(`${found.length + dishes.length} results`, `${found.length + dishes.length} முடிவுகள்`)}</p>
          {found.length + dishes.length === 0 ? (
            <p className="lede py-8">{t(`Nothing matches “${q}”. Try a dish or a spice name.`, `“${q}” க்கு முடிவுகள் இல்லை. உணவு அல்லது மசாலா பெயரைத் தேடிப் பாருங்கள்.`)}</p>
          ) : (
            <div className="grid gap-x-12 gap-y-8 pt-7 lg:grid-cols-[1.6fr_1fr]">
              {found.length > 0 && (
                <section>
                  <h2 className="label mb-3 text-bark-soft">{t("Products", "தயாரிப்புகள்")}</h2>
                  <ul className="grid gap-x-8 sm:grid-cols-2">
                    {found.map((p) => (
                      <li key={p.slug}>
                        <Link href={href(lang, `/products/${p.slug}`)} onClick={close} className="flex items-center gap-4 group p-2 transition-colors hover:bg-sand">
                          <span className="relative size-16 shrink-0 overflow-hidden" style={{ background: p.tint }}>
                            {p.pack ? <Image src={pack(p.pack)} alt="" width={64} height={96} sizes="64px" className="mx-auto mt-1 h-20 w-auto" /> : <Image src={photo(p.photos[0])} alt="" fill sizes="64px" className="object-cover" />}
                          </span>
                          <span><span className="serif type-3 block">{p.name[lang]}</span><span className="label text-bark-soft">{getCategory(p.category).name[lang]}</span></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {dishes.length > 0 && (
                <section>
                  <h2 className="label mb-3 text-bark-soft">{t("Recipes", "சமையல் குறிப்புகள்")}</h2>
                  <ul>
                    {dishes.map((r) => (
                      <li key={r.slug}>
                        <Link href={href(lang, `/recipes/${r.slug}`)} onClick={close} className="flex items-center gap-4 group p-2 transition-colors hover:bg-sand">
                          <span className="relative size-16 shrink-0 overflow-hidden"><Image src={photo(r.photo)} alt="" fill sizes="64px" className="object-cover" /></span>
                          <span className="serif type-3">{r.name[lang]}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
