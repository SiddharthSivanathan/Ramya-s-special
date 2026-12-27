import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui";
import { products } from "@/data/products";
import { pack, photo } from "@/lib/asset";
import { pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang), t = pick(lang);
  return seo(lang, "/brand", t("Brand Identity", "பிராண்ட் அடையாளம்"), t("The Ramya's Special logo, colours, typography, voice and packaging system.", "Ramya's Special லோகோ, நிறங்கள், எழுத்துரு, குரல், பொதி வடிவமைப்பு."));
}

function Tile({ className, children, label }: { className: string; children: ReactNode; label: string }) {
  return (
    <figure><div className={`grid aspect-[4/3] place-items-center ${className}`}>{children}</div><figcaption className="mt-3 text-bark-soft">{label}</figcaption></figure>
  );
}

export default async function BrandPage({ params }: Props) {
  const lang = asLang((await params).lang), t = pick(lang);
  const colours = [
    { name: t("Rice Cream", "அரிசி வெண்மை"), hex: "#F7F0E3", grow: 7, dark: true, use: t("The ground most pages sit on", "பெரும்பாலான பக்கங்களின் பின்னணி") },
    { name: t("Earth", "மண் பழுப்பு"), hex: "#1D120C", grow: 4, dark: false, use: t("Text and photographic chapters", "எழுத்து, புகைப்படப் பகுதிகள்") },
    { name: t("Jute", "சணல்"), hex: "#EADDC4", grow: 2.4, dark: true, use: t("Quiet second ground", "இரண்டாம் பின்னணி") },
    { name: t("Dried Chilli", "காய்ந்த மிளகாய்"), hex: "#8E1D12", grow: 1.6, dark: false, use: t("Main actions", "முக்கிய செயல்கள்") },
    { name: t("Bean Orange", "பீன் ஆரஞ்சு"), hex: "#E35F27", grow: 1.1, dark: true, use: t("The logo, and progress", "லோகோ, முன்னேற்றக் கோடு") },
    { name: t("Turmeric", "மஞ்சள்"), hex: "#E6A62B", grow: 0.9, dark: true, use: t("Labels on dark", "அடர் பின்னணியில் குறிப்புகள்") },
    { name: t("Curry Leaf", "கறிவேப்பிலை"), hex: "#4A5426", grow: 0.9, dark: false, use: t("WhatsApp", "வாட்ஸ்அப்") },
  ];
  const packs = products.filter((p) => p.pack);
  return (
    <>
      <header className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-bark text-cream">
        <div data-drift className="absolute inset-0 -z-20"><Image src={photo("texture-turmeric")} alt="" fill preload sizes="100vw" className="object-cover" /></div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(29_18_12/0.9)_0%,rgb(29_18_12/0.05)_60%,rgb(29_18_12/0.35)_100%)]" />
        <Logo className="enter mx-auto my-auto w-[min(74vw,46rem)] pt-28 drop-shadow-[0_24px_40px_rgb(29_18_12/0.45)]" />
        <div className="wrap grid items-end gap-x-16 gap-y-5 pb-12 lg:grid-cols-[1.4fr_1fr] lg:pb-16">
          <h1 className="type-1">{t("The Ramya's Special identity", "Ramya's Special அடையாளம்")}</h1>
          <p className="lede text-cream/90">{t("One bean, seven colours and the spices themselves. This page shows how they work together.", "ஒரு பீன் வடிவம், ஏழு நிறங்கள், மசாலாப் பொருட்கள். அவை எப்படி இணைகின்றன என்பதை இந்தப் பக்கம் காட்டுகிறது.")}</p>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <h2 className="type-display max-w-[14em]">{t("The logo", "லோகோ")}</h2>
          <p className="lede mb-10 mt-4 max-w-[52ch] text-bark-soft">{t("A soft slab wordmark inside a leaning bean. Keep it whole: never separate the name from SPECIAL, recolour the bean or straighten its tilt.", "சாய்ந்த பீன் வடிவத்திற்குள் மென்மையான எழுத்து. முழுமையாகவே பயன்படுத்தவும்: பெயரையும் SPECIAL என்பதையும் பிரிக்கவோ, நிறத்தையோ சாய்வையோ மாற்றவோ கூடாது.")}</p>
          <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            <Tile className="bg-white" label={t("Primary, as supplied", "முதன்மை வடிவம்")}><Logo className="w-3/5" /></Tile>
            <Tile className="bg-bean text-white" label={t("Outline on orange, as on the store signage", "ஆரஞ்சில் கோட்டு வடிவம், கடைப் பலகையில் உள்ளபடி")}><Logo variant="outline" className="w-3/5" /></Tile>
            <Tile className="bg-bark" label={t("Primary on dark", "அடர் பின்னணியில்")}><Logo className="w-3/5" /></Tile>
            <Tile className="border border-bark/20 bg-white text-bark" label={t("One colour, for stamps and invoices. Proposed, needs approval", "ஒரே நிறம், முத்திரை, ரசீதுகளுக்கு. பரிந்துரை, ஒப்புதல் தேவை")}><Logo variant="mono" className="w-3/5" /></Tile>
          </div>
        </div>
      </section>

      <section aria-labelledby="colour">
        <div className="wrap mb-10"><h2 id="colour" className="type-display">{t("Colour, in proportion", "நிறங்களும் அவற்றின் அளவும்")}</h2><p className="lede mt-4 max-w-[52ch] text-bark-soft">{t("Wider bands are used more. Cream and earth carry the page, so a spice colour always means something.", "அகலமான பட்டைகள் அதிகம் பயன்படுத்தப்படும். வெண்மையும் மண் நிறமும் அடித்தளம்; மசாலா நிறங்கள் தேவைப்படும் இடத்தில் மட்டும்.")}</p></div>
        <ul className="flex flex-col border-y border-bark/15 lg:h-[34rem] lg:flex-row">
          {colours.map((c) => (
            <li key={c.hex} style={{ backgroundColor: c.hex, flexGrow: c.grow }} className={`flex min-w-0 flex-col justify-end p-5 [overflow-wrap:anywhere] lg:p-3 xl:p-5 lg:basis-28 ${c.dark ? "text-bark" : "text-cream"}`}>
              <span className="serif text-[1.2rem] leading-tight">{c.name}</span><span>{c.hex}</span><span className="leading-snug">{c.use}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="type-display">{t("Type that speaks both languages", "இரு மொழிகளிலும் பேசும் எழுத்து")}</h2>
          <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[1.3fr_1fr]">
            <div className="border-t border-bark/30 pt-6">
              <p className="serif text-[clamp(3rem,1.5rem+6vw,6.5rem)] leading-none">Sambar</p>
              <p lang="ta" className="serif mt-3 text-[clamp(2.4rem,1.2rem+4.6vw,5rem)]">சாம்பார்</p>
              <p className="mt-6 max-w-[46ch] text-bark-soft">{t("Headlines: Instrument Serif, set large and close. Tamil headlines use Noto Serif Tamil.", "தலைப்புகள்: ஆங்கிலத்தில் Instrument Serif, தமிழில் Noto Serif Tamil.")}</p>
            </div>
            <div className="border-t border-bark/30 pt-6">
              <p className="text-[2rem] leading-snug">Stir into the tamarind water and simmer.</p>
              <p lang="ta" className="mt-3 text-[1.7rem] leading-snug">புளித் தண்ணீரில் சேர்த்துக் கொதிக்க விடவும்.</p>
              <p className="mt-6 text-bark-soft">{t("Reading text: Manrope. Navigation, labels and buttons: DM Sans. Tamil text: Mukta Malar.", "உரை: Manrope. பட்டியல், பொத்தான்கள்: DM Sans. தமிழ் உரை: Mukta Malar.")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-chilli text-cream">
        <div className="wrap">
          <p className="type-display serif max-w-[13em]">{t("Bringing Authentic Indian Flavours to Every Kitchen.", "ஒவ்வொரு சமையலறைக்கும் உண்மையான இந்தியச் சுவை.")}</p>
          <p className="mt-5 text-cream/85">{t("Brand tagline", "பிராண்ட் வாசகம்")}</p>
          <dl className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [t("Warm", "அன்பானது"), t("Talks like someone in the kitchen, not someone selling to it.", "விற்பவரைப் போலல்ல, உடன் சமைப்பவரைப் போலப் பேசும்.")],
              [t("Rooted", "மரபில் வேரூன்றியது"), t("Uses the real names of dishes and tools.", "உணவுகளையும் கருவிகளையும் அவற்றின் உண்மைப் பெயர்களாலேயே அழைக்கும்.")],
              [t("Practical", "நடைமுறைக்கு ஏற்றது"), t("Says how much, when to add it and what to expect.", "எவ்வளவு, எப்போது, எப்படி என்பதைச் சொல்லும்.")],
              [t("Honest", "நேர்மையானது"), t("Makes no claim that the label cannot support.", "லேபிளில் நிரூபிக்க முடியாத எதையும் சொல்லாது.")],
            ].map(([k, v]) => <div key={k} className="border-t border-cream/40 pt-4"><dt className="type-2 serif">{k}</dt><dd className="mt-2 text-cream/90">{v}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="type-display">{t("What the brand stands for", "பிராண்ட் எதற்காக நிற்கிறது")}</h2>
          <dl>
            {[
              [t("Company", "நிறுவனம்"), t("Ramya's Special makes masala blends and spice powders for Indian home cooking.", "இந்திய வீட்டுச் சமையலுக்கான மசாலா கலவைகளையும் தூள்களையும் தயாரிக்கிறது Ramya's Special.")],
              [t("Inspiration", "உத்வேகம்"), t("The masala dabba: a round tin of small bowls that every other flavour is built from.", "அஞ்சறைப் பெட்டி: எல்லாச் சுவைகளும் பிறக்கும் சிறு கிண்ணங்களின் வட்டப் பெட்டி.")],
              [t("Philosophy", "கொள்கை"), t("Respect the recipe. Blend for the dish, not for the label.", "செய்முறைக்கு மரியாதை. பெயருக்காக அல்ல, உணவுக்காகக் கலப்போம்.")],
              [t("Vision", "தொலைநோக்கு"), t("A place for traditional Indian flavour in every kitchen.", "ஒவ்வொரு சமையலறையிலும் பாரம்பரிய இந்தியச் சுவை.")],
              [t("Mission", "நோக்கம்"), t("Dependable masalas that fit the way families already cook.", "குடும்பங்கள் சமைக்கும் முறைக்குப் பொருந்தும் நம்பகமான மசாலாக்கள்.")],
              [t("Commitment", "உறுதிமொழி"), t("Flavours stay true to the dish they are named after.", "எந்த உணவின் பெயரோ, அந்த உணவின் உண்மையான சுவை.")],
            ].map(([k, v]) => <div key={k} className="grid gap-x-8 gap-y-1 border-t border-bark/20 py-5 sm:grid-cols-[10rem_1fr]"><dt className="type-2 serif">{k}</dt><dd className="lede">{v}</dd></div>)}
          </dl>
        </div>
      </section>

      <section aria-labelledby="packaging" className="overflow-hidden bg-sand pt-20 lg:pt-28">
        <div className="wrap grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.2fr]">
          <h2 id="packaging" className="type-display">{t("One pack, many flavours", "ஒரே வடிவமைப்பு, பல சுவைகள்")}</h2>
          <div>
            <p className="lede text-bark-soft">{t("Four things stay the same on every pack: the wave at the top, the bean, the dish photographed in its bowl, and the drawn herbs. Only the colour of the wave changes.", "ஒவ்வொரு பொதியிலும் நான்கு மாறாது: மேலே அலை, பீன் வடிவம், கிண்ணத்தில் உணவின் படம், கோட்டோவிய மூலிகைகள். அலையின் நிறம் மட்டுமே மாறும்.")}</p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">{packs.map((p) => <li key={p.slug} className="flex items-center gap-2"><span className="size-5 rounded-full" style={{ background: p.tint }} />{p.name[lang]}</li>)}</ul>
          </div>
        </div>
        <ul className="wrap mt-14 flex items-end justify-center">
          {packs.map((p, i) => (
            <li key={p.slug} className={`w-1/5 max-w-60 ${i ? "-ml-[2%]" : ""}`}><Image src={pack(p.pack!)} alt={p.name[lang]} width={600} height={940} sizes="20vw" className="w-full translate-y-[3%] drop-shadow-[0_12px_18px_rgb(42_22_16/0.3)]" /></li>
          ))}
        </ul>
      </section>
      <div className="relative aspect-[16/11] w-full lg:aspect-[2/1]"><Image src={pack("shelf")} alt={t("The full pouch and carton range on a supermarket shelf with branded signage", "பலகையுடன் கூடிய சூப்பர் மார்க்கெட் அலமாரியில் முழு வரிசை")} fill sizes="100vw" className="object-cover object-[50%_30%]" /></div>
    </>
  );
}
