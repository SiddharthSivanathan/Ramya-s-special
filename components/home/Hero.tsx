import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getProduct } from "@/data/products";
import { img, pack } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";
import { Wave } from "../ui";

/** Three supplied pouches on terracotta stands. `size` and `stand` are shares of --s, the height of the middle pack. */
const trio = [
  { slug: "turmeric-powder", w: 512, h: 926, size: 0.84, stand: 0.3, wide: 0.72, d: 520 },
  { slug: "sambar-powder", w: 795, h: 1193, size: 1, stand: 0.47, wide: 0.98, d: 300 },
  { slug: "chilli-powder", w: 586, h: 1002, size: 0.84, stand: 0.3, wide: 0.76, d: 640 },
];
/** The South Indian way with masala, named in Tamil first. It describes the kitchen tradition, not the company's own process. */
const method = [
  { ta: "வறுத்தல்", en: "Roast", note: { en: "Whole spices warm in a dry pan until their aroma rises.", ta: "மணம் வரும் வரை முழு மசாலாவை வறுப்பது." } },
  { ta: "அரைத்தல்", en: "Grind", note: { en: "Then they are ground, fine or coarse, to suit the dish.", ta: "உணவுக்கு ஏற்ற பதத்தில் அரைப்பது." } },
  { ta: "தாளித்தல்", en: "Temper", note: { en: "Mustard and curry leaves crackle in hot oil.", ta: "கடுகு, கறிவேப்பிலை எண்ணெயில் பொரிவது." } },
];
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const s = (n: number) => `calc(var(--s) * ${n})`;

/** A sunlit wall, a rising sun and the packs. Everything moves with CSS alone. The five-slide version is kept in HeroSlideshow.tsx. */
export function Hero({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <section className="hero relative isolate flex min-h-svh flex-col overflow-hidden text-bark">
      <div aria-hidden className="hero-shade absolute -right-[12%] -top-[8%] -z-10 w-[150%] sm:w-[105%] lg:w-[78%]">
        <Image src={img("palm-shadow.webp")} alt="" width={1200} height={900} preload sizes="(min-width: 1024px) 78vw, 130vw" className="h-auto w-full" />
      </div>

      <h1 className="hero-title relative z-10 mx-auto px-4 pt-[6.4rem] text-center text-chilli lg:pt-[6rem]">
        {[t("Bringing Authentic Indian", "ஒவ்வொரு சமையலறைக்கும்"), t("Flavours to Every Kitchen.", "உண்மையான இந்தியச் சுவை.")].map((line, i) => (
          <span key={line} className="hero-line lg:whitespace-nowrap"><span style={delay(80 + i * 130)}>{line}{i === 0 && " "}</span></span>
        ))}
      </h1>

      <div className="wrap relative flex flex-1 flex-col lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-x-6 lg:items-end">
        <p className="lede enter relative z-10 mx-auto mt-5 max-w-[34ch] text-center lg:mx-0 lg:mt-0 lg:max-w-[16rem] lg:text-[1.1rem] lg:self-center lg:pb-10 lg:text-left" style={delay(420)}>
          {t("Discover the richness of traditional Indian spices, thoughtfully blended to bring authentic flavours to your everyday cooking.", "பாரம்பரிய இந்திய மசாலாக்களின் செழுமையை அறியுங்கள். உங்கள் அன்றாடச் சமையலுக்காகக் கவனத்துடன் கலக்கப்பட்டவை.")}
        </p>

        <div className="enter relative z-10 mx-auto mt-6 w-full max-w-md lg:order-3 lg:mx-0 lg:mt-0 lg:max-w-[16rem] lg:self-center lg:justify-self-end lg:pb-10" style={delay(520)}>
          <h2 className="type-3 text-center text-chilli lg:text-[1.65rem] lg:[&:lang(ta)]:text-[1.2rem] lg:text-left">{t("Masala, the South Indian way", "தென்னிந்திய மசாலா முறை")}</h2>
          <ul className="mt-3 grid grid-cols-3 text-center lg:mt-4 lg:grid-cols-1 lg:text-left">
            {method.map((d) => (
              <li key={d.ta} className="border-chilli/25 px-1 not-first:border-l lg:border-t lg:px-0 lg:py-2.5 lg:not-first:border-l-0">
                <p className="flex flex-col lg:flex-row lg:items-baseline lg:gap-2.5">
                  <span lang="ta" className="serif whitespace-nowrap text-[min(1.3rem,4.1vw)] text-chilli lg:text-[1.3rem]">{d.ta}</span>
                  {lang === "en" && <span className="label">{d.en}</span>}
                </p>
                <p className="hidden text-[0.95rem] leading-normal lg:[@media(min-height:47rem)]:block">{d.note[lang]}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-trio relative isolate mx-auto mt-8 flex items-end justify-center gap-[calc(var(--s)*0.05)] lg:order-2 lg:mt-0 lg:gap-[calc(var(--s)*0.17)]">
          <div aria-hidden className="hero-sun absolute left-1/2 -z-10 aspect-square rounded-full" style={{ width: s(1.62), bottom: s(0.2), marginLeft: s(-0.81) }} />
          {trio.map(({ slug, w, h, size, stand, wide, d }, i) => (
            <Link key={slug} href={href(lang, `/products/${slug}`)} aria-label={getProduct(slug)!.name[lang]} className={`hero-stand group relative block shrink-0 ${i === 1 ? "z-10" : ""}`} style={{ paddingBottom: s(stand), ...delay(d) }}>
              <span aria-hidden className="hero-plinth absolute left-1/2 -translate-x-1/2" style={{ width: s(wide), height: s(stand + 0.06), bottom: 0 }} />
              <Image src={pack(slug)} alt="" width={w} height={h} {...(i === 1 ? { preload: true } : { loading: "eager" as const })} sizes="(min-width: 1024px) 22vw, 42vw" style={{ height: s(size), aspectRatio: `${w}/${h}` }}
                className="hero-pouch relative w-auto max-w-none transition-transform duration-500 ease-out-soft group-hover:-translate-y-[3.5%] group-focus-visible:-translate-y-[3.5%]" />
            </Link>
          ))}
        </div>
      </div>
      <Wave className="relative z-20 -mt-[clamp(2.4rem,8vw,7rem)] text-cream" />
      <span className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-cream" aria-hidden />
    </section>
  );
}
