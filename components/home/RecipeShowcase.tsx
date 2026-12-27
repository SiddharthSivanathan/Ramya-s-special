"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getProduct } from "@/data/products";
import { difficulties, recipeCategories, recipes, type RecipeCategory } from "@/data/recipes";
import { photo } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";

/** The plate fills the screen. Choosing a dish changes the photograph, the facts and the masalas together. */
export function RecipeShowcase({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [cat, setCat] = useState<RecipeCategory>("south-indian");
  const [slug, setSlug] = useState("chicken-chettinad");
  const list = recipes.filter((r) => r.categories.includes(cat));
  const r = list.find((x) => x.slug === slug) ?? list[0];
  return (
    <section aria-labelledby="cook" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-bark text-cream">
      <div className="stack absolute inset-0 -z-10" aria-hidden>
        {list.map((x) => <div key={x.slug} data-on={x === r}><Image src={photo(x.photo)} alt="" fill sizes="100vw" className="object-cover object-[50%_55%]" /></div>)}
        <div className="z-10 bg-[linear-gradient(0deg,rgb(29_18_12/0.95)_0%,rgb(29_18_12/0.55)_50%,rgb(29_18_12/0.55)_100%)] opacity-100!" />
      </div>
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-5 pt-20 lg:pt-28">
        <h2 id="cook" className="type-2">{t("Tonight's dinner, worked out", "இன்றைய இரவு உணவு தயார்")}</h2>
        <div role="group" aria-label={t("Recipe categories", "சமையல் வகைகள்")} className="no-bar relative -mx-5 flex max-w-[calc(100%+2.5rem)] overflow-x-auto px-5">
          {recipeCategories.map((c) => <button key={c.id} type="button" className="chip" aria-pressed={c.id === cat} onClick={() => setCat(c.id)}>{c.name[lang]}</button>)}
        </div>
      </div>
      <div className="wrap mt-auto grid items-end gap-x-16 gap-y-10 pb-16 pt-40 lg:grid-cols-[1.7fr_1fr] lg:pb-14 lg:pt-12">
        <div key={r.slug} className="enter">
          <h3 className="type-display"><Link href={href(lang, `/recipes/${r.slug}`)} data-cursor={t("Cook this", "சமைக்க")}>{r.name[lang]}</Link></h3>
          <p className="lede mt-5 max-w-[42ch]">{r.intro[lang]}</p>
          <dl className="mt-7 flex flex-wrap gap-x-12 gap-y-5">
            <div><dt className="label text-cream/75">{t("Time", "நேரம்")}</dt><dd className="serif text-[1.9rem]">{r.minutes} {t("min", "நிமி.")}</dd></div>
            <div><dt className="label text-cream/75">{t("Difficulty", "கடினம்")}</dt><dd className="serif text-[1.9rem]">{difficulties[r.difficulty][lang]}</dd></div>
            <div><dt className="label text-cream/75">{t("Cook it with", "தேவையான மசாலாக்கள்")}</dt><dd className="mt-1.5 flex flex-wrap gap-x-5 gap-y-2">{r.products.map((p) => <Link key={p} href={href(lang, `/products/${p}`)} className="link">{getProduct(p)!.name[lang]}</Link>)}</dd></div>
          </dl>
          <Link href={href(lang, `/recipes/${r.slug}`)} data-magnetic className="btn btn-light mt-8">{t("See the recipe", "செய்முறையைக் காண")}<span className="sr-only">: {r.name[lang]}</span></Link>
        </div>
        <div>
          <ul>
            {list.map((x) => (
              <li key={x.slug} className="border-t border-cream/25">
                <button type="button" aria-pressed={x === r} onClick={() => setSlug(x.slug)} className="serif w-full py-3 text-left text-[1.5rem] text-cream/70 transition-[padding,color] duration-400 ease-out-soft hover:text-cream aria-pressed:pl-4 aria-pressed:text-turmeric">{x.name[lang]}</button>
              </li>
            ))}
          </ul>
          <Link href={href(lang, "/recipes")} className="link mt-6 inline-block">{t("All recipes", "அனைத்து சமையல் குறிப்புகள்")}</Link>
        </div>
      </div>
    </section>
  );
}
