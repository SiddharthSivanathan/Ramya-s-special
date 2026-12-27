import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getProduct } from "@/data/products";
import { pack, photo } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";
import { Wave } from "../ui";

/** Five supplied pouches, tallest in the middle, rising from behind the pack wave. */
const lineup = [
  { slug: "garam-masala", w: 472, h: 866, css: "h-[66%] z-10", d: 620 },
  { slug: "rasam-powder", w: 666, h: 1067, css: "h-[83%] z-20 -ml-[5%]", d: 420 },
  { slug: "sambar-powder", w: 795, h: 1193, css: "h-full z-30 -ml-[7.5%]", d: 250 },
  { slug: "chilli-powder", w: 586, h: 1002, css: "h-[84%] z-20 -ml-[8%]", d: 420 },
  { slug: "turmeric-powder", w: 512, h: 926, css: "h-[68%] z-10 -ml-[4%]", d: 620 },
];
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Two background photographs fade into each other. The five-slide version is kept in HeroSlideshow.tsx. */
export function Hero({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-bark text-white">
      <div className="hero-bg absolute inset-0 -z-10">
        <Image src={photo("spice-table")} alt="" fill preload sizes="100vw" className="object-cover object-[60%_50%]" />
        <Image src={photo("chilli-dark")} alt="" fill loading="lazy" sizes="100vw" className="hero-swap object-cover opacity-0" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(30_14_9/0.94)_0%,rgb(30_14_9/0.8)_38%,rgb(30_14_9/0.28)_100%)] max-lg:bg-[linear-gradient(180deg,rgb(30_14_9/0.9)_0%,rgb(30_14_9/0.78)_50%,rgb(30_14_9/0.3)_100%)]" />
      </div>

      <div className="wrap grid flex-1 items-end gap-x-6 pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:pt-24">
        <div className="self-center lg:pb-32">
          <h1 className="type-1 enter text-cream">{t("Bringing Authentic Indian Flavours to Every Kitchen.", "ஒவ்வொரு சமையலறைக்கும் உண்மையான இந்தியச் சுவை.")}</h1>
          <p className="lede enter mt-6 max-w-[36ch] text-cream/90" style={delay(140)}>
            {t("Discover the richness of traditional Indian spices, thoughtfully blended to bring authentic flavours to your everyday cooking.", "பாரம்பரிய இந்திய மசாலாக்களின் செழுமையை அறியுங்கள். உங்கள் அன்றாடச் சமையலுக்காகக் கவனத்துடன் கலக்கப்பட்டவை.")}
          </p>
          <div className="enter mt-8 flex flex-wrap gap-3" style={delay(260)}>
            <Link href={href(lang, "/products")} className="btn bg-ember text-white hover:bg-chilli">{t("Explore Our Products", "தயாரிப்புகளைப் பாருங்கள்")}</Link>
            <Link href={href(lang, "/about")} className="btn btn-ghost">{t("Discover Our Story", "எங்கள் கதை")}</Link>
          </div>
        </div>

        <div className="hero-packs mt-10 lg:mt-0">
          <div className="mx-auto flex h-[clamp(9rem,49vw,30rem)] items-end justify-center lg:h-[min(70svh,25vw,29rem)] lg:justify-start">
            {lineup.map(({ slug, w, h, css, d }) => (
              <Link key={slug} href={href(lang, `/products/${slug}`)} aria-label={getProduct(slug)!.name[lang]} className={`hero-pack group relative block shrink-0 ${css}`} style={{ aspectRatio: `${w}/${h}`, ...delay(d) }}>
                <Image src={pack(slug)} alt="" width={w} height={h} preload={slug === "sambar-powder"} sizes="(min-width: 1024px) 26vw, 45vw"
                  className="size-full drop-shadow-[0_10px_24px_rgb(0_0_0/0.55)] transition-transform duration-500 ease-out-soft group-hover:-translate-y-[4%] group-focus-visible:-translate-y-[4%]" />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Wave className="relative z-40 -mt-[clamp(1.5rem,5vw,4.75rem)] text-cream" />
      <span className="absolute inset-x-0 bottom-0 z-40 h-[3px] bg-cream" aria-hidden />
    </section>
  );
}
