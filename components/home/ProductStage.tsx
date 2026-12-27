"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { categories, getCategory, products, type CategoryId } from "@/data/products";
import { img, pack, photo } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";
import { productMessage, whatsappUrl } from "@/lib/whatsapp";
import { SocialIcon } from "../ui";

const SPICES = [
  { file: "bay-leaves", w: 447, h: 369, spot: "left-[7%] top-[36%] w-[clamp(5rem,9vw,9rem)]" },
  { file: "chillies", w: 386, h: 312, spot: "left-[36%] top-[34%] w-[clamp(5rem,9vw,9rem)] max-sm:left-[42%]" },
  { file: "cardamom", w: 114, h: 89, spot: "left-[56%] top-[40%] w-[clamp(2.4rem,3.4vw,3.4rem)] max-sm:hidden" },
  { file: "cinnamon", w: 398, h: 196, spot: "left-[72%] top-[27%] w-[clamp(5.5rem,10vw,10rem)] rotate-[-8deg]" },
];

/** One product at a time on the page's own cream, above a wave whose colour changes as the gallery moves sideways. */
export function ProductStage({ lang, heading }: { lang: Lang; heading: string }) {
  const t = pick(lang);
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [at, setAt] = useState(0);
  const track = useRef<HTMLUListElement>(null);
  const list = cat === "all" ? products : products.filter((p) => p.category === cat);
  const now = list[Math.min(at, list.length - 1)];
  const step = () => { const el = track.current!, a = el.children[0] as HTMLElement, b = el.children[1] as HTMLElement | undefined; return b ? b.offsetLeft - a.offsetLeft : el.clientWidth; };
  const go = (n: number) => track.current?.scrollTo({ left: n * step(), behavior: "smooth" });
  const choose = (id: CategoryId | "all") => { setCat(id); setAt(0); track.current?.scrollTo({ left: 0, behavior: "instant" }); };
  const arrow = "grid size-12 place-items-center rounded-full border border-bark/40 transition-colors hover:bg-bark hover:text-cream disabled:pointer-events-none disabled:opacity-30";
  return (
    <section aria-labelledby="featured" className="relative isolate flex min-h-svh flex-col overflow-hidden pt-20 lg:pt-22">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <h2 id="featured" className="type-2">{heading}</h2>
        <div role="group" aria-label={t("Filter by category", "வகைப்படி வடிகட்டு")} className="no-bar relative -mx-5 flex max-w-[calc(100%+2.5rem)] overflow-x-auto px-5">
          <button type="button" className="chip" aria-pressed={cat === "all"} onClick={() => choose("all")}>{t("All", "அனைத்தும்")}</button>
          {categories.filter((c) => products.some((p) => p.category === c.id)).map((c) => <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => choose(c.id)}>{c.name[lang]}</button>)}
        </div>
      </div>
      <ul ref={track} onScroll={() => setAt(Math.round(track.current!.scrollLeft / step()))} className="no-bar relative my-auto flex snap-x snap-mandatory overflow-x-auto py-8 lg:py-7">
        {list.map((p) => {
          const url = href(lang, `/products/${p.slug}`);
          return (
            <li key={p.slug} data-on={p === now} className="group/slide w-[88vw] shrink-0 snap-center px-3 first:ml-[6vw] last:mr-[6vw] lg:w-[72vw] lg:px-8 lg:first:ml-[14vw] lg:last:mr-[14vw]">
              <article className="grid h-full items-center gap-x-[5vw] gap-y-6 transition-opacity duration-700 group-data-[on=false]/slide:opacity-25 lg:grid-cols-[0.85fr_1.15fr]">
                <Link href={url} tabIndex={-1} aria-hidden data-cursor={t("View", "காண்க")} className="group relative block h-[42svh] min-h-72 lg:h-[46svh]">
                  {p.pack ? (
                    <Image src={pack(p.pack)} alt="" width={795} height={1193} sizes="(min-width: 1024px) 32vw, 70vw" className="mx-auto h-full w-auto object-contain drop-shadow-[0_12px_10px_rgb(29_18_12/0.3)] transition-transform duration-700 ease-out-soft group-hover:-rotate-2 group-hover:scale-[1.04]" />
                  ) : (
                    <span className="bean-mask absolute inset-x-0 top-1/2 block aspect-[2/1.15] -translate-y-1/2 overflow-hidden transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"><Image src={photo(p.photos[0])} alt="" fill sizes="(min-width: 1024px) 32vw, 85vw" className="object-cover transition-transform duration-1000 ease-out-soft group-hover:scale-110" /></span>
                  )}
                </Link>
                <div>
                  <p className="label text-ember">{getCategory(p.category).name[lang]}</p>
                  <h3 className="type-display mt-2"><Link href={url}>{p.name[lang]}</Link></h3>
                  <p className="lede mt-5 max-w-[34ch] text-bark-soft">{p.short[lang]}</p>
                  <p className="label mt-3 text-bark-soft">{t("Pack sizes: ", "பொதி அளவுகள்: ")}{p.sizes?.join(", ") ?? t("to be confirmed", "உறுதி செய்யப்படும்")}{!p.pack && <>. {t("Pack photo to follow", "பொதிப் படம் விரைவில்")}</>}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link href={url} data-magnetic className="btn btn-primary">{t("View Details", "விவரங்கள்")}<span className="sr-only">: {p.name[lang]}</span></Link>
                    <a href={whatsappUrl(productMessage(lang, p.name[lang]))} target="_blank" rel="noopener noreferrer" className="btn btn-line"><SocialIcon name="whatsapp" />{t("WhatsApp Enquiry", "வாட்ஸ்அப் விசாரணை")}<span className="sr-only">: {p.name[lang]}</span></a>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      <div className="wrap flex items-center gap-4 max-sm:pr-16">
        <div className="h-0.5 flex-1 bg-bark/20"><div className="h-full bg-ember transition-[width] duration-500 ease-out-soft" style={{ width: `${((at + 1) / list.length) * 100}%` }} /></div>
        <button type="button" className={arrow} onClick={() => go(at - 1)} disabled={at === 0} aria-label={t("Previous product", "முந்தையது")}><ArrowLeft className="size-5" aria-hidden /></button>
        <button type="button" className={arrow} onClick={() => go(at + 1)} disabled={at >= list.length - 1} aria-label={t("Next product", "அடுத்தது")}><ArrowRight className="size-5" aria-hidden /></button>
      </div>
      {/* The wave from the packs, in the colour of the pack on show, with whole spices resting on it. */}
      <div aria-hidden className="relative mt-8 h-[clamp(8.5rem,21svh,13rem)] lg:mt-1">
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <path fill="var(--color-leaf)" d="M0 90C190 160 420 165 700 118C960 74 1200 48 1440 88V200C1200 146 960 164 700 208C440 250 190 240 0 182Z" />
          <path fill={now.pack ? now.tint : now.category === "non-veg" ? "var(--color-ember)" : "var(--color-bean)"} className="transition-[fill] duration-900" d="M0 72C190 142 420 148 700 102C960 58 1200 32 1440 70V188C1200 134 960 152 700 196C440 238 190 228 0 170Z" />
        </svg>
        {SPICES.map((x) => <Image key={x.spot} src={img(`spices/${x.file}.webp`)} alt="" width={x.w} height={x.h} sizes="160px" className={`absolute h-auto ${x.spot}`} />)}
      </div>
    </section>
  );
}
