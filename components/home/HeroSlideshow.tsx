"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { getProduct } from "@/data/products";
import { pack, photo } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";
import { PowderFall } from "./PowderFall";

const HOLD = 7000;
const slides: { photo: string; at: string; en: string[]; ta: string[] }[] = [
  { photo: "chilli-texture", at: "50% 40%", en: ["The art of", "authentic", "flavour."], ta: ["உண்மையான", "சுவையின் கலை."] },
  { photo: "texture-turmeric", at: "50% 50%", en: ["Rooted in", "tradition."], ta: ["மரபில்", "வேரூன்றியது."] },
  { photo: "spice-table", at: "55% 50%", en: ["Crafted with", "the richness", "of spices."], ta: ["மசாலாக்களின்", "செழுமையில்", "உருவானது."] },
  { photo: "mutton-bowl", at: "50% 60%", en: ["Every dish", "tells a story."], ta: ["ஒவ்வொரு உணவும்", "ஒரு கதை சொல்லும்."] },
  { photo: "chilli-dark", at: "50% 50%", en: ["Bringing", "authentic", "taste to", "your home."], ta: ["உண்மையான", "சுவை", "உங்கள்", "இல்லத்திற்கு."] },
];
const lineup = [
  { slug: "garam-masala", w: 472, h: 866, css: "h-[68%] z-10", d: 500 },
  { slug: "rasam-powder", w: 666, h: 1067, css: "h-[84%] z-20 -ml-[6%]", d: 320 },
  { slug: "sambar-powder", w: 795, h: 1193, css: "h-full z-30 -ml-[8%]", d: 160 },
  { slug: "chilli-powder", w: 586, h: 1002, css: "h-[84%] z-20 -ml-[8%]", d: 320 },
  { slug: "turmeric-powder", w: 512, h: 926, css: "h-[69%] z-10 -ml-[5%]", d: 500 },
];

export function HeroSlideshow({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const touch = useRef(0);
  const go = (n: number) => setI((n + slides.length) % slides.length);

  // The first photograph loads alone; the other four follow once the page has settled.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => { setReady(true); if (still) setPaused(true); }, 1200);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    if (paused || !ready) return;
    const id = setInterval(() => { if (!document.hidden && window.scrollY < window.innerHeight) setI((n) => (n + 1) % slides.length); }, HOLD);
    return () => clearInterval(id);
  }, [paused, ready, i]);

  const s = slides[i];
  const round = "grid size-12 place-items-center rounded-full border border-cream/45 transition-colors hover:bg-cream hover:text-bark";
  return (
    <section aria-roledescription={t("slideshow", "படத்தொகுப்பு")} aria-label={t("Introduction", "அறிமுகம்")} className="relative isolate flex h-svh min-h-[38rem] flex-col justify-end overflow-hidden bg-bark text-cream"
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 60) go(i + (d < 0 ? 1 : -1)); }}>
      <h1 className="sr-only">{t("Ramya's Special. Bringing Authentic Indian Flavours to Every Kitchen.", "Ramya's Special. ஒவ்வொரு சமையலறைக்கும் உண்மையான இந்தியச் சுவை.")}</h1>
      <div className="absolute inset-0 -z-10" aria-hidden>
        {slides.map((x, n) => (n === 0 || ready) && (
          <div key={x.photo} className="hero-slide" data-on={n === i}>
            <div className={`push absolute inset-0 ${n === 1 ? "[mask-image:linear-gradient(180deg,transparent_14%,#000_48%)]" : n === 4 ? "opacity-45" : ""}`}>
              <Image src={photo(x.photo)} alt="" fill preload={n === 0} loading={n === 0 ? undefined : "lazy"} sizes="100vw" className="object-cover" style={{ objectPosition: x.at }} />
            </div>
            {n === 1 && <PowderFall active={i === 1} />}
            <div className="absolute inset-0 bg-[linear-gradient(75deg,rgb(29_18_12/0.84)_0%,rgb(29_18_12/0.46)_38%,rgb(29_18_12/0)_62%),linear-gradient(180deg,rgb(29_18_12/0.55)_0%,transparent_24%)]" />
          </div>
        ))}
      </div>

      {i === 4 && (
        <div className="mb-5 mt-24 flex max-h-[40svh] min-h-0 flex-1 items-end justify-center lg:absolute lg:bottom-28 lg:right-[4vw] lg:m-0 lg:h-[min(62svh,25vw)] lg:max-h-none lg:justify-end">
          {lineup.map(({ slug, w, h, css, d }) => (
            <Link key={slug} href={href(lang, `/products/${slug}`)} aria-label={getProduct(slug)!.name[lang]} className={`pack-up group relative block shrink-0 ${css}`} style={{ aspectRatio: `${w}/${h}`, "--d": `${d}ms` } as CSSProperties}>
              <Image src={pack(slug)} alt="" width={w} height={h} sizes="(min-width: 1024px) 24vw, 34vw" className="size-full drop-shadow-[0_20px_30px_rgb(0_0_0/0.6)] transition-transform duration-500 ease-out-soft group-hover:-translate-y-[4%]" />
            </Link>
          ))}
        </div>
      )}

      <div className="wrap pointer-events-none relative z-40 pb-7 lg:pb-10">
        <p key={i} className={`serif type-hero ${lang === "en" ? "lg:text-[min(clamp(3.3rem,1.2rem+8.6vw,10.5rem),calc((100svh-21rem)/3.6))]!" : ""}`} aria-live={paused ? "polite" : "off"}>
          {s[lang].map((line, n) => <span key={line} className={`hero-line ${lang === "en" ? "uppercase" : ""}`}><span style={{ "--d": `${250 + n * 110}ms` } as CSSProperties}>{line}</span></span>)}
        </p>
        <div className="pointer-events-auto mt-8 flex flex-wrap gap-3 lg:mt-10">
          <Link href={href(lang, "/products")} data-magnetic className="btn btn-light">{t("Explore Our Products", "தயாரிப்புகளைப் பாருங்கள்")}</Link>
          <Link href={href(lang, "/about")} data-magnetic className="btn btn-ghost">{t("Discover Our Story", "எங்கள் கதை")}</Link>
        </div>
        <div className="pointer-events-auto mt-9 flex items-center gap-3 max-sm:pr-16 lg:mt-12">
          <div className="flex flex-1 gap-2 sm:gap-3">
            {slides.map((x, n) => (
              <button key={x.photo} type="button" onClick={() => { setReady(true); go(n); }} aria-label={t(`Slide ${n + 1}: ${x.en.join(" ")}`, `படம் ${n + 1}: ${x.ta.join(" ")}`)} aria-current={n === i} className="group flex-1 py-4">
                <span className="block h-0.5 overflow-hidden bg-cream/30 transition-colors group-hover:bg-cream/60">
                  <span key={`${n === i}`} className={`block h-full origin-left bg-cream ${n === i ? (ready && !paused ? "hero-fill" : "") : n < i ? "" : "scale-x-0"}`} style={{ "--hold": `${HOLD}ms` } as CSSProperties} />
                </span>
              </button>
            ))}
          </div>
          <button type="button" className={round} onClick={() => setPaused((p) => !p)} aria-label={paused ? t("Play slideshow", "இயக்கு") : t("Pause slideshow", "நிறுத்து")}>{paused ? <Play className="size-5" aria-hidden /> : <Pause className="size-5" aria-hidden />}</button>
          <button type="button" className={`${round} max-sm:hidden`} onClick={() => { setReady(true); go(i - 1); }} aria-label={t("Previous slide", "முந்தைய படம்")}><ArrowLeft className="size-5" aria-hidden /></button>
          <button type="button" className={`${round} max-sm:hidden sm:mr-16`} onClick={() => { setReady(true); go(i + 1); }} aria-label={t("Next slide", "அடுத்த படம்")}><ArrowRight className="size-5" aria-hidden /></button>
        </div>
      </div>
    </section>
  );
}
