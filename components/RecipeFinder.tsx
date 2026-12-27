"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { getProduct, products } from "@/data/products";
import { difficulties, mainIngredients, recipeCategories, recipes, type Recipe } from "@/data/recipes";
import { photo } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";

const ANGLE = 360 / recipes.length;
type Filters = { cat: string; main: string; masala: string };
const NONE: Filters = { cat: "", main: "", masala: "" };
const fits = (r: Recipe, f: Filters) => (!f.cat || r.categories.some((c) => c === f.cat)) && (!f.main || r.main === f.main) && (!f.masala || r.products.includes(f.masala));
const used = products.filter((p) => recipes.some((r) => r.products.includes(p.slug)));

/** Every dish is a bowl on one thali. Choosing a bowl turns the thali and serves that dish in the middle; the filters clear away what does not fit. */
export function RecipeFinder({ lang, heading }: { lang: Lang; heading: ReactNode }) {
  const t = pick(lang);
  const [filters, setFilters] = useState(NONE);
  const [on, setOn] = useState(0);
  const [turn, setTurn] = useState(0);
  const matches = recipes.filter((r) => fits(r, filters));
  const dish = recipes[on];

  function serve(i: number) {
    let steps = (i - on + recipes.length) % recipes.length;
    if (steps > recipes.length / 2) steps -= recipes.length; // the shorter way round
    setTurn((x) => x - steps * ANGLE);
    setOn(i);
  }
  function filter(change: Partial<Filters>) {
    const f = { ...filters, ...change };
    setFilters(f);
    if (!fits(dish, f)) {
      const first = recipes.findIndex((r) => fits(r, f));
      if (first >= 0) serve(first);
    }
  }
  const next = () => serve(recipes.indexOf(matches[(matches.indexOf(dish) + 1) % matches.length]));

  const select = (key: keyof Filters, label: string, options: [string, string][]) => (
    <div>
      <label htmlFor={`f-${key}`} className="label text-bark-soft">{label}</label>
      <select id={`f-${key}`} className="field" value={filters[key]} onChange={(e) => filter({ [key]: e.target.value })}>
        <option value="">{t("Any", "எதுவும்")}</option>{options.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
      </select>
    </div>
  );

  return (
    <div className="wrap pt-28 lg:pt-30">
      <div className="grid items-end gap-x-[5vw] gap-y-9 lg:grid-cols-[1fr_1.15fr]">
      {heading}
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-3">
        {select("cat", t("Food category", "உணவு வகை"), recipeCategories.map((c) => [c.id, c.name[lang]]))}
        {select("main", t("Main ingredient", "முக்கியப் பொருள்"), Object.entries(mainIngredients).map(([k, v]) => [k, v[lang]]))}
        {select("masala", t("Masala you have", "உங்களிடம் உள்ள மசாலா"), used.map((p) => [p.slug, p.name[lang]]))}
      </div>
      </div>
      <div className="mt-12 grid items-center gap-x-[5vw] gap-y-10 lg:mt-10 lg:grid-cols-[minmax(0,40rem)_minmax(0,1fr)]">
        <div role="group" aria-label={t("Choose a dish from the thali", "தட்டிலிருந்து ஓர் உணவைத் தேர்ந்தெடுக்கவும்")} className="thali relative mx-auto aspect-square w-full max-w-[40rem] rounded-full lg:max-w-[clamp(30rem,100svh-17.5rem,40rem)]" style={{ "--turn": `${turn}deg` } as React.CSSProperties}>
          <div className={`stack thali-plate absolute inset-[25%] overflow-hidden rounded-full transition-opacity duration-500 ${matches.length ? "" : "opacity-20"}`}>
            {recipes.map((r, i) => <div key={r.slug} data-on={i === on}><Image src={photo(`plate-${r.photo}`)} alt={i === on ? r.name[lang] : ""} fill loading={i ? "lazy" : "eager"} sizes="(min-width: 1024px) 20rem, 48vw" className="object-cover" /></div>)}
          </div>
          <div className="thali-ring pointer-events-none absolute inset-0">
            {recipes.map((r, i) => {
              const ok = fits(r, filters);
              return (
                <div key={r.slug} className="thali-seat" style={{ "--a": `${i * ANGLE}deg` } as React.CSSProperties}>
                  <button type="button" disabled={!ok} aria-pressed={i === on && ok} aria-label={r.name[lang]} title={r.name[lang]} onClick={() => serve(i)}
                    className="thali-bowl pointer-events-auto relative block size-full overflow-hidden rounded-full disabled:cursor-default disabled:opacity-15 disabled:grayscale">
                    <Image src={photo(`plate-${r.photo}`)} alt="" fill sizes="8rem" className="object-cover" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        <div aria-live="polite" className="lg:min-h-[27rem] lg:content-center">
          {matches.length ? (
            <div key={dish.slug} className="page-in">
              <h2 className="type-1">{dish.name[lang]}</h2>
              <p className="lede mt-5 max-w-[40ch] text-bark-soft">{dish.intro[lang]}</p>
              <p className="label mt-6 flex flex-wrap gap-x-7 gap-y-1"><span>{dish.minutes} {t("minutes", "நிமிடங்கள்")}</span><span>{difficulties[dish.difficulty][lang]}</span><span>{t(`Serves ${dish.serves}`, `${dish.serves} பேருக்கு`)}</span></p>
              <p className="mt-7 border-t border-bark/15 pt-5 text-bark-soft">{t("Cook it with", "இதற்குத் தேவை")}</p>
              <ul className="mt-2 flex flex-wrap gap-x-7 gap-y-2">{dish.products.map((s) => <li key={s}><Link href={href(lang, `/products/${s}`)} className="link text-leaf">{getProduct(s)!.name[lang]}</Link></li>)}</ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href={href(lang, `/recipes/${dish.slug}`)} className="btn bg-leaf text-white hover:bg-bark">{t("Cook this", "செய்முறையைக் காண")}</Link>
                {matches.length > 1 && <button type="button" onClick={next} className="btn btn-line">{t("Next dish", "அடுத்த உணவு")}<ArrowRight className="size-4" aria-hidden /></button>}
              </div>
            </div>
          ) : (
            <div className="page-in">
              <h2 className="type-2 max-w-[14em]">{t("No recipe matches those choices yet", "இந்தத் தேர்வுக்குப் பொருந்தும் குறிப்பு இன்னும் இல்லை")}</h2>
              <button type="button" className="btn btn-line mt-8" onClick={() => setFilters(NONE)}>{t("Show every recipe", "அனைத்தையும் காட்டு")}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
