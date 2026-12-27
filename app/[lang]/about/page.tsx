import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { KolamRule, PaintingFrame, SareeBorder, TempleArch } from "@/components/about/Tradition";
import { Kolam } from "@/components/Kolam";
import { Pending } from "@/components/ui";
import { pack, photo } from "@/lib/asset";
import { href, pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang), t = pick(lang);
  return seo(lang, "/about", t("About Us", "எங்களைப் பற்றி"), t("The story, philosophy, vision and mission behind Ramya's Special masalas.", "Ramya's Special மசாலாக்களின் கதை, கொள்கை, தொலைநோக்கு, நோக்கம்."));
}
/** A classic company page dressed in Tamil craft: temple arches, a silk border, kolam, a painting frame. */
export default async function AboutPage({ params }: Props) {
  const lang = asLang((await params).lang), t = pick(lang);
  const { founder } = site;
  const arches = [
    { when: t("Yesterday", "நேற்று"), text: t("A pounding stone and a craft learnt at home", "ஓர் உரலும், வீட்டில் கற்ற கைப்பக்குவமும்"), img: photo("stone-grinding"), alt: t("Spices being pounded by hand", "கையால் மசாலா இடிப்பது"), at: "20% 82%" },
    { when: t("Today", "இன்று"), text: t("Our own name on every pack", "ஒவ்வொரு பொதியிலும் எங்கள் பெயர்"), img: null, alt: "", at: "" },
    { when: t("Tomorrow", "நாளை"), text: t("A place in every kitchen", "ஒவ்வொரு சமையலறையிலும் ஓர் இடம்"), img: photo("thali-leaf"), alt: t("A South Indian meal served with many small bowls", "பல கிண்ணங்களுடன் பரிமாறப்பட்ட தென்னிந்திய உணவு"), at: "50% 45%" },
  ];
  const creed = [
    { word: t("VISION", "கனவு"), title: t("Our vision", "எங்கள் தொலைநோக்கு"), text: t("A place for traditional Indian flavour in every kitchen, wherever that kitchen is.", "எங்கிருந்தாலும், ஒவ்வொரு சமையலறையிலும் பாரம்பரிய இந்தியச் சுவைக்கு ஓர் இடம்.") },
    { word: t("MISSION", "பணி"), title: t("Our mission", "எங்கள் நோக்கம்"), text: t("Dependable masalas that fit the way families already cook, with clear labels and packs that keep well.", "குடும்பங்கள் சமைக்கும் முறைக்குப் பொருந்தும் நம்பகமான மசாலாக்களை, தெளிவான லேபிள்களுடனும் நல்ல பொதிகளுடனும் வழங்குவது.") },
  ];
  // Shown until founder.points is filled in lib/site.ts.
  const pointsToAdd = [
    { en: "Where the founder comes from", ta: "நிறுவனரின் சொந்த ஊர்" },
    { en: "How the masala work began", ta: "மசாலாத் தொழில் தொடங்கிய விதம்" },
    { en: "Experience in the trade", ta: "இத்தொழிலில் உள்ள அனுபவம்" },
    { en: "What matters most in every pack", ta: "ஒவ்வொரு பொதியிலும் முக்கியமாகக் கருதுவது" },
  ];
  const row = "mx-auto grid w-[min(100%-2.5rem,72rem)] items-center gap-x-20 gap-y-12 lg:grid-cols-2";
  const copy = "mt-6 space-y-5 text-[1.08rem] leading-[1.9] text-bark-soft";
  return (
    <>
      <section className="pt-[4.6rem]">
        <div className="relative overflow-hidden bg-chilli text-cream">
          <Kolam cols={7} rows={6} className="absolute -left-40 top-1/2 w-[30rem] -translate-y-1/2 text-[#dca63f] opacity-25 max-lg:hidden" />
          <Kolam cols={7} rows={6} className="absolute -right-40 top-1/2 w-[30rem] -translate-y-1/2 text-[#dca63f] opacity-25 max-lg:hidden" />
          <div className="relative mx-auto w-[min(100%-2.5rem,54rem)] pb-14 pt-14 text-center sm:pb-56 lg:pt-20">
            <Kolam cols={4} rows={3} className="mx-auto w-20 text-[#e9b956]" />
            <h1 className="mt-7 text-[clamp(2.9rem,1.6rem+4.6vw,6rem)] leading-[0.98] [&:lang(ta)]:text-[clamp(1.6rem,1rem+2.7vw,3.5rem)] [&:lang(ta)]:leading-[1.35]">{t("We started from scratch.", "வெறுங்கையோடு தொடங்கினோம்.")}</h1>
            <p className="mx-auto mt-6 max-w-[46ch] text-[1.12rem] leading-[1.75] text-cream/90">{t("Ramya’s Special grew the way good masala does: slowly, by hand, and with the taste of home in mind.", "நல்ல மசாலாவைப் போலவே Ramya’s Special வளர்ந்தது: நிதானமாக, கைப்பக்குவத்தோடு, வீட்டுச் சுவையை மனதில் வைத்து.")}</p>
          </div>
        </div>
        <SareeBorder />
        <ol className="relative mx-auto mt-14 grid w-[min(100%-2.5rem,66rem)] gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-10 sm:-mt-56 sm:grid-cols-3">
          {arches.map((x, i) => (
            <li key={x.when} className="max-sm:grid max-sm:grid-cols-[9.5rem_1fr] max-sm:items-center max-sm:gap-8 sm:text-center">
              <TempleArch className={i === 1 ? "sm:-mx-[6%]" : "sm:mt-[15.6%]"}>
                {x.img ? <Image src={x.img} alt={x.alt} fill preload={i === 0} sizes="(min-width: 640px) 20rem, 10rem" className="object-cover" style={{ objectPosition: x.at }} /> : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#f6c65b,#dd8a26_75%)]"><Image src={pack("sambar-powder")} alt={t("A pouch of Ramya's Special Sambar Powder", "Ramya's Special சாம்பார் பொடி")} fill preload sizes="(min-width: 640px) 22rem, 10rem" className="object-contain object-bottom px-[13%] pb-[7%] pt-[24%] drop-shadow-[0_16px_18px_rgb(40_12_2/0.4)]" /></div>
                )}
              </TempleArch>
              <div>
                <h2 className="type-3 text-chilli sm:mt-9">{x.when}</h2>
                <p className="mx-auto mt-2 max-w-[26ch] text-bark-soft max-sm:mx-0">{x.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${row} pt-24 lg:pt-32`}>
        <div>
          <h2 className="type-2">{t("How we began", "எங்கள் தொடக்கம்")}</h2>
          <div className={copy}>
            <p>{t("There was no known name to lean on. There was only a craft that every South Indian home understands: good spices, a pounding stone, and the patience to do it properly.", "சொல்லிக்கொள்ளப் பெயர் எதுவும் இல்லை. இருந்தது ஒவ்வொரு தென்னிந்திய வீட்டுக்கும் தெரிந்த ஒரு கைப்பக்குவம் மட்டுமே: நல்ல மசாலாப் பொருட்கள், ஓர் உரல், பொறுமை.")}</p>
            <p>{t("Roast each spice on its own. Let it rest. Pound it, sieve it, then pound it again. We learnt not to hurry any of it.", "ஒவ்வொன்றையும் தனியாக வறுத்து, ஆறவைத்து, இடித்து, சலித்து, மீண்டும் இடிக்க வேண்டும். எதிலும் அவசரப்படக் கூடாது என்று கற்றுக்கொண்டோம்.")}</p>
          </div>
          {!site.history && <p className="mt-6"><Pending>{t("Starting year and place to be supplied", "தொடங்கிய ஆண்டும் இடமும் வழங்கப்படும்")}</Pending></p>}
        </div>
        <figure>
          <PaintingFrame className="aspect-[5/4]"><Image src={photo("hands-grinding")} alt={t("Two hands grinding spices in a stone mortar", "கல் உரலில் மசாலா அரைக்கும் கைகள்")} fill sizes="(min-width: 1024px) 33rem, 92vw" className="object-cover" /></PaintingFrame>
          <figcaption className="mt-4 text-center text-[0.92rem] text-bark-soft">{t("Representative photograph", "மாதிரிப் படம்")}</figcaption>
        </figure>
      </section>

      {site.history && (
        <ol className="mx-auto grid w-[min(100%-2.5rem,72rem)] gap-8 pt-16 sm:grid-cols-2 lg:grid-cols-4">
          {site.history.map((h) => <li key={h.year} className="border-t-2 border-chilli pt-4"><h3 className="type-3 text-chilli">{h.year}</h3><p className="mt-2 text-bark-soft">{h.text[lang]}</p></li>)}
        </ol>
      )}

      <section className={`${row} pt-20 lg:pt-28`}>
        <PaintingFrame className="aspect-[5/4] max-lg:order-2"><Image src={pack("shelf")} alt={t("Ramya's Special pouches and cartons on a shelf", "அலமாரியில் Ramya's Special பைகளும் அட்டைப்பெட்டிகளும்")} fill sizes="(min-width: 1024px) 33rem, 92vw" className="object-cover" /></PaintingFrame>
        <div>
          <h2 className="type-2">{t("Where we are today", "இன்று நாங்கள்")}</h2>
          <div className={copy}>
            <p>{t("What began with one craft now fills a shelf: sambar and rasam for every day, masalas for chicken, mutton and fish, and the single spices a kitchen reaches for most.", "ஒரு கைப்பக்குவத்தில் தொடங்கியது இன்று ஓர் அலமாரியை நிறைக்கிறது: தினசரி சாம்பார், ரசப் பொடிகள்; சிக்கன், மட்டன், மீன் மசாலாக்கள்; சமையலறைக்கு அதிகம் தேவைப்படும் தனி மசாலாத் தூள்கள்.")}</p>
          </div>
          <Link href={href(lang, "/products")} className="link mt-7 inline-block">{t("See our masalas", "எங்கள் மசாலாக்களைக் காண")}</Link>
        </div>
      </section>

      <section className="mx-auto w-[min(100%-2.5rem,56rem)] py-24 text-center lg:py-32">
        <KolamRule />
        <p className="serif type-2 my-10 [&:lang(ta)]:leading-[1.5]">{t("A family that loves its sambar this month should find the same taste the next.", "இந்த மாதம் பிடித்த சாம்பார், அடுத்த மாதமும் அதே சுவையில் இருக்க வேண்டும்.")}</p>
        <KolamRule />
      </section>

      <section className="mx-auto grid w-[min(100%-2.5rem,54rem)] items-center gap-x-16 gap-y-10 pb-24 sm:grid-cols-[16rem_1fr] lg:pb-32">
        <PaintingFrame className="aspect-[4/5] w-full max-w-[16rem]">
          {founder.photo ? <Image src={founder.photo} alt={founder.name ?? t("The founder of Ramya's Special", "Ramya's Special நிறுவனர்")} fill sizes="16rem" className="object-cover" /> : (
            <div className="grid size-full place-content-center px-4 text-center"><Pending>{t("Founder's photograph", "நிறுவனரின் படம்")}</Pending></div>
          )}
        </PaintingFrame>
        <div>
          <h2 className="type-2">{founder.name ?? t("Our founder", "எங்கள் நிறுவனர்")}</h2>
          {founder.role && <p className="mt-2 font-semibold text-chilli">{founder.role[lang]}</p>}
          {founder.bio && <p className="mt-4 text-bark-soft">{founder.bio[lang]}</p>}
          <ul className="mt-6">
            {(founder.points ?? pointsToAdd).map((x) => <li key={x.en} className="flex gap-4 py-2 text-bark-soft"><span aria-hidden className="mt-[0.62em] size-2 shrink-0 rotate-45 bg-chilli" />{x[lang]}</li>)}
          </ul>
          {!founder.points && <p className="mt-4"><Pending>{t("Name and details to be supplied", "பெயரும் விவரங்களும் வழங்கப்படும்")}</Pending></p>}
        </div>
      </section>

      {/* Vision and mission: the packs stand before the logo shape, filled with banana leaf. */}
      <section className="px-2.5 pb-2.5 lg:px-4 lg:pb-4">
        <div className="grid items-center gap-y-12 overflow-hidden rounded-[1.75rem] bg-sand px-5 py-14 sm:px-12 lg:min-h-[42rem] lg:grid-cols-[1.15fr_1fr] lg:gap-x-[clamp(2.5rem,5vw,6rem)] lg:rounded-[2.5rem] lg:px-[clamp(2.5rem,5vw,6rem)] lg:py-20">
          <div className="relative mx-auto aspect-[1.3] w-full max-w-[46rem]">
            <div className="bean-mask absolute inset-x-0 top-[13%] aspect-[1.75] overflow-hidden bg-leaf">
              <Image src={photo("texture-leaf")} alt="" fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
            </div>
            <span aria-hidden className="absolute inset-x-[8%] bottom-[5%] h-[6%] rounded-[50%] bg-bark/45 blur-xl" />
            <Image src={pack("rasam-powder")} alt={t("Ramya's Special Rasam Powder", "Ramya's Special ரசப் பொடி")} width={666} height={1067} sizes="(min-width: 1024px) 14vw, 28vw" className="absolute bottom-[9%] left-[4%] h-[64%] w-auto max-w-none" />
            <Image src={pack("chilli-powder")} alt={t("Ramya's Special Chilli Powder", "Ramya's Special மிளகாய்த் தூள்")} width={586} height={1002} sizes="(min-width: 1024px) 14vw, 28vw" className="absolute bottom-[9%] right-[5%] h-[64%] w-auto max-w-none" />
            <Image src={pack("sambar-powder")} alt={t("Ramya's Special Sambar Powder", "Ramya's Special சாம்பார் பொடி")} width={795} height={1193} sizes="(min-width: 1024px) 20vw, 40vw" className="absolute bottom-[5%] left-1/2 h-[82%] w-auto max-w-none -translate-x-1/2 drop-shadow-[0_18px_20px_rgb(29_18_12/0.35)]" />
            <Image src="/images/spices/bay-leaves.webp" alt="" width={447} height={369} sizes="(min-width: 1024px) 10vw, 20vw" className="absolute -bottom-[2%] -left-[2%] h-auto w-[19%]" />
            <Image src="/images/spices/chillies.webp" alt="" width={386} height={312} sizes="(min-width: 1024px) 10vw, 20vw" className="absolute -bottom-[2%] -right-[2%] h-auto w-[19%]" />
          </div>
          <div>
            {creed.map((x, i) => (
              <div key={x.title} className={`@container relative ${i ? "mt-11 border-t border-leaf/30 pt-11 lg:mt-14 lg:pt-14" : ""}`}>
                <span aria-hidden className="serif pointer-events-none block select-none whitespace-nowrap text-[min(25cqw,9rem)] leading-[0.8] tracking-[-0.01em] text-leaf/15 [&:lang(ta)]:text-[min(22cqw,7.5rem)] [&:lang(ta)]:leading-none">{x.word}</span>
                <div className="relative -mt-[min(9cqw,3.2rem)]">
                  <h2 className="type-2 text-chilli">{x.title}</h2>
                  <p className="mt-4 max-w-[38ch] text-[1.15rem] leading-[1.75]">{x.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
