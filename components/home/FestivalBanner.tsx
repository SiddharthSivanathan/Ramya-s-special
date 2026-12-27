"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { festivals } from "@/data/content";
import { getProduct } from "@/data/products";
import { getRecipe } from "@/data/recipes";
import { photo } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";

export function FestivalBanner({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [id, setId] = useState(festivals[0].id);
  const f = festivals.find((x) => x.id === id)!;
  return (
    <section aria-label={t("Festival cooking", "பண்டிகைச் சமையல்")} className="section">
      <div className="wrap grid items-center gap-x-[6vw] gap-y-12 lg:grid-cols-[1.25fr_1fr]">
        <div className="stack relative aspect-[4/3] overflow-hidden bg-bark lg:-ml-[max(3.5rem,calc(50vw-46rem))] lg:aspect-auto lg:h-[88svh]" aria-hidden>
          {festivals.map((x) => <div key={x.id} data-on={x.id === id}><Image src={photo(x.photo)} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" /></div>)}
        </div>
        <div>
          <div role="group" aria-label={t("Choose a festival", "பண்டிகையைத் தேர்ந்தெடுக்கவும்")} className="flex flex-wrap">
            {festivals.map((x) => <button key={x.id} type="button" className="chip" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.name[lang]}</button>)}
          </div>
          <div key={f.id} aria-live="polite" className="enter mt-8 lg:min-h-[26rem]">
            <h2 className="type-1">{f.title[lang]}</h2>
            <p className="lede mt-6 max-w-[40ch] text-bark-soft">{f.text[lang]}</p>
            {f.offer && <p className="mt-5 inline-block bg-turmeric px-3 py-1.5 font-semibold">{f.offer[lang]}</p>}
            <Link href={href(lang, `/recipes/${f.recipe}`)} data-magnetic className="btn btn-primary mt-8">{t(`Cook ${getRecipe(f.recipe)!.name.en}`, `${getRecipe(f.recipe)!.name.ta} செய்முறை`)}</Link>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3">{f.products.map((p) => <Link key={p} href={href(lang, `/products/${p}`)} className="link">{getProduct(p)!.name[lang]}</Link>)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
