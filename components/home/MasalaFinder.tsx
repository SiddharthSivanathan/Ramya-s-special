"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getProduct, meals } from "@/data/products";
import { photo } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";
import { productMessage, whatsappUrl } from "@/lib/whatsapp";
import { ProductVisual } from "../ProductCard";
import { SocialIcon } from "../ui";

export function MasalaFinder({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [id, setId] = useState(meals[0].id);
  const meal = meals.find((m) => m.id === id)!;
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="px-5 py-20 lg:py-32 lg:pl-[max(3.5rem,calc(50vw-46rem))] lg:pr-16">
        <h2 data-lines className="type-1 max-w-[9em]">{t("What Are You Planning to Cook Today?", "இன்று என்ன சமைக்கப் போகிறீர்கள்?")}</h2>
        <div role="group" aria-label={t("Choose a meal", "உணவைத் தேர்ந்தெடுக்கவும்")} className="mt-8 flex flex-wrap gap-x-7 gap-y-1 lg:mt-12">
          {meals.map((m) => (
            <button key={m.id} type="button" aria-pressed={m.id === id} onClick={() => setId(m.id)}
              className="serif type-2 relative py-1.5 text-left text-bark/45 transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-bean after:transition-transform after:duration-500 after:ease-out-soft hover:text-bark aria-pressed:text-bark aria-pressed:after:scale-x-100">{m.label[lang]}</button>
          ))}
        </div>
        <ul key={id} aria-live="polite" aria-label={t(`Masalas for: ${meal.label.en}`, `${meal.label.ta}: பரிந்துரைக்கப்படும் மசாலாக்கள்`)} className="mt-10 lg:mt-14">
          {meal.products.map((slug, i) => {
            const p = getProduct(slug)!;
            return (
              <li key={slug} className="enter group grid grid-cols-[5.5rem_1fr] items-center gap-x-5 border-t border-bark/20 py-4 sm:grid-cols-[6.5rem_1fr_auto]" style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
                <Link href={href(lang, `/products/${slug}`)} tabIndex={-1} aria-hidden><ProductVisual product={p} lang={lang} sizes="110px" bare className="aspect-square" /></Link>
                <div><h3 className="type-3">{p.name[lang]}</h3><p className="mt-1 leading-snug text-bark-soft">{p.short[lang]}</p></div>
                <div className="col-start-2 flex items-center gap-4 sm:col-start-3">
                  <Link href={href(lang, `/products/${slug}`)} className="link my-2">{t("View Details", "விவரங்கள்")}<span className="sr-only">: {p.name[lang]}</span></Link>
                  <a href={whatsappUrl(productMessage(lang, p.name[lang]))} target="_blank" rel="noopener noreferrer" title={t("WhatsApp Enquiry", "வாட்ஸ்அப் விசாரணை")} aria-label={`${t("WhatsApp Enquiry", "வாட்ஸ்அப் விசாரணை")}: ${p.name[lang]}`} className="grid size-11 place-items-center rounded-full border border-leaf/50 text-leaf transition-colors hover:bg-leaf hover:text-white"><SocialIcon name="whatsapp" /></a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="relative min-h-[70vw] overflow-hidden bg-bark lg:min-h-0">
        <div className="stack absolute inset-0 lg:sticky lg:top-0 lg:h-svh" aria-hidden>
          {meals.map((m) => <div key={m.id} data-on={m.id === id}><Image src={photo(m.photo)} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /></div>)}
        </div>
      </div>
    </div>
  );
}
