import type { Metadata } from "next";
import { Eye, Hand, Plus, Utensils, Wind } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SpicePicker } from "@/components/QualityExplorer";
import { Pending } from "@/components/ui";
import { photo } from "@/lib/asset";
import { href, pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang), t = pick(lang);
  return seo(lang, "/quality", t("Our Quality", "எங்கள் தரம்"), t("How Ramya's Special approaches raw material selection, processing, hygiene, packaging and quality checks.", "மூலப்பொருள் தேர்வு, தயாரிப்பு, சுகாதாரம், பொதி செய்தல், தரப் பரிசோதனை பற்றிய எங்கள் அணுகுமுறை."));
}
export default async function QualityPage({ params }: Props) {
  const lang = asLang((await params).lang), t = pick(lang);
  const standards = [
    [t("Ingredient sourcing", "பொருட்கள் வரும் இடங்கள்"), t("Where a spice grows shapes its colour, oil and heat. We will list our growing regions here once they are confirmed.", "மசாலா விளையும் இடமே அதன் நிறம், எண்ணெய்த்தன்மை, காரத்தைத் தீர்மானிக்கிறது. உறுதியானதும் எங்கள் கொள்முதல் பகுதிகளை இங்கே பட்டியலிடுவோம்."), t("Sourcing regions to be supplied", "கொள்முதல் பகுதிகள் வழங்கப்படும்")],
    [t("Hygiene standards", "சுகாதாரத் தரநிலைகள்"), t("Powders pick up moisture and odours easily, so clean, dry surfaces and covered handling matter at every step.", "பொடிகள் ஈரத்தையும் வாசனையையும் எளிதில் ஈர்த்துக்கொள்ளும். எனவே ஒவ்வொரு படியிலும் சுத்தமான, உலர்ந்த சூழலும் மூடிய கையாளுதலும் அவசியம்."), t("Plant hygiene procedures to be supplied", "ஆலையின் சுகாதார நடைமுறைகள் வழங்கப்படும்")],
    [t("Packaging standards", "பொதித் தரநிலைகள்"), t("A masala is only as good as its seal. The pouch has a zip closure so it can be shut again after each use.", "மூடி சரியாக இருந்தால்தான் மசாலாவின் மணம் நிலைக்கும். ஒவ்வொரு முறையும் மீண்டும் மூட, பையில் ஜிப் உள்ளது."), t("Material and shelf-life details to be supplied", "பொதிப் பொருள், பயன்பாட்டுக் கால விவரங்கள் வழங்கப்படும்")],
    [t("Quality assurance", "தர உறுதி"), t("Colour, aroma, texture and taste are the four things a cook notices first, so they are the four things to check.", "சமைப்பவர் முதலில் கவனிப்பது நிறம், மணம், பதம், சுவை. எனவே நாங்களும் அவற்றையே பரிசோதிக்கிறோம்."), t("Laboratory and batch testing details to be supplied", "ஆய்வகப் பரிசோதனை விவரங்கள் வழங்கப்படும்")],
  ];
  const checks = [
    { icon: Eye, name: t("Look", "பாருங்கள்"), text: t("Spread a pinch on white paper. The colour should be even.", "ஒரு சிட்டிகையை வெள்ளைத் தாளில் பரப்புங்கள். நிறம் சீராக இருக்க வேண்டும்.") },
    { icon: Wind, name: t("Smell", "முகருங்கள்"), text: t("Open the pack and wait a second. The aroma should reach you first.", "பையைத் திறந்து ஒரு நொடி காத்திருங்கள். மணம் தானாக வர வேண்டும்.") },
    { icon: Hand, name: t("Feel", "தொட்டுப் பாருங்கள்"), text: t("Rub it between your fingers. It should be dry and free of lumps.", "விரல்களுக்கிடையே தேயுங்கள். கட்டியின்றி உலர்ந்திருக்க வேண்டும்.") },
    { icon: Utensils, name: t("Taste", "சுவையுங்கள்"), text: t("Warm a little in oil, then taste. Heat brings the flavour out.", "சிறிது எண்ணெயில் சூடாக்கிச் சுவையுங்கள். சூட்டில் சுவை வெளிவரும்.") },
  ];
  const gap = "pb-[clamp(5rem,3.5rem+5vw,9rem)]";
  const fold = "group border-t border-bark/15 last:border-b";
  const summary = "flex items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden";
  const plus = <Plus className="size-6 shrink-0 text-leaf transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} aria-hidden />;
  return (
    <div>
      <header className="wrap grid items-center gap-x-16 gap-y-12 pb-20 pt-32 lg:min-h-[88svh] lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-28">
        <div>
          <h1 className="type-1 enter max-w-[9em] [&:lang(ta)]:max-w-none">{t("Good masala is mostly good choosing.", "நல்ல தேர்வே நல்ல மசாலா.")}</h1>
          <p className="lede enter mt-7 max-w-[40ch] text-bark-soft" style={{ "--d": "120ms" } as React.CSSProperties}>{t("What happens to a spice before it is ground decides most of what you taste.", "அரைப்பதற்கு முன் மசாலாப் பொருளுக்கு என்ன நடக்கிறது என்பதே அதன் சுவையைத் தீர்மானிக்கிறது.")}</p>
          <p className="enter mt-10" style={{ "--d": "220ms" } as React.CSSProperties}><Link href={`${href(lang, "/")}#process`} className="btn bg-leaf text-white hover:bg-bark">{t("See how it is made", "தயாரிக்கும் முறையைக் காண")}</Link></p>
        </div>
        <div className="enter relative aspect-[5/4] overflow-hidden bg-sand" style={{ "--d": "160ms" } as React.CSSProperties}><Image src={photo("whole-spices")} alt={t("Whole spices", "முழு மசாலாப் பொருட்கள்")} fill preload sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" /></div>
      </header>

      <section className={`wrap ${gap}`}>
        <h2 className="type-2">{t("What a good spice looks like", "நல்ல மசாலாப் பொருள் எப்படி இருக்கும்")}</h2>
        <p className="mb-12 mt-4 max-w-[52ch] text-bark-soft">{t("Choose a spice to see what to look for before it is ground.", "அரைப்பதற்கு முன் எதைக் கவனிக்க வேண்டும் என்பதை அறிய ஒன்றைத் தேர்ந்தெடுங்கள்.")}</p>
        <SpicePicker lang={lang} />
      </section>

      <section className={`wrap ${gap}`}>
        <h2 className="type-2">{t("Check your pack at home", "உங்கள் பொதியை வீட்டிலேயே சோதியுங்கள்")}</h2>
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {checks.map(({ icon: Icon, name, text }) => <li key={name} className="border-t border-leaf/40 pt-7"><Icon className="size-8 text-leaf" strokeWidth={1.25} aria-hidden /><h3 className="type-3 mt-5">{name}</h3><p className="mt-3 max-w-[32ch] text-bark-soft">{text}</p></li>)}
        </ul>
      </section>

      <section className={`wrap grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.7fr] ${gap}`}>
        <div>
          <h2 className="type-2 max-w-[9em]">{t("Our standards, in detail", "எங்கள் தரநிலைகள், விரிவாக")}</h2>
          <p className="mt-5 max-w-[36ch] text-bark-soft">{t("Have a question about a pack? Ask us directly.", "பொதி பற்றி ஏதேனும் கேள்வியா? எங்களிடம் நேரடியாகக் கேளுங்கள்.")}</p>
          <a href={whatsappUrl(t("Hello, I have a question about the quality of your products.", "வணக்கம், உங்கள் தயாரிப்புகளின் தரம் பற்றி ஒரு கேள்வி உள்ளது."))} target="_blank" rel="noopener noreferrer" className="link mt-6 inline-block text-leaf">{t("Ask on WhatsApp", "வாட்ஸ்அப்பில் கேளுங்கள்")}</a>
        </div>
        <div>
          {standards.map(([k, v, p], i) => (
            <details key={k} open={i === 0} name="standards" className={fold}>
              <summary className={summary}><h3 className="type-3">{k}</h3>{plus}</summary>
              <div className="pb-8"><p className="max-w-[56ch] text-bark-soft">{v}</p><p className="mt-4"><Pending>{p}</Pending></p></div>
            </details>
          ))}
          <details name="standards" className={fold}>
            <summary className={summary}><h3 className="type-3">{t("Certifications", "சான்றிதழ்கள்")}</h3>{plus}</summary>
            <div className="pb-8">
              {site.certifications.length ? (
                <ul className="flex flex-wrap gap-8">{site.certifications.map((c) => <li key={c.licence}><Image src={c.image} alt={c.name} width={120} height={80} className="h-16 w-auto" /><p className="mt-2">{c.name}<br />{c.licence}</p></li>)}</ul>
              ) : <><p className="max-w-[56ch] text-bark-soft">{t("Certificates are shown here only with a valid licence number.", "செல்லுபடியாகும் உரிம எண்ணுடன் மட்டுமே சான்றிதழ்கள் இங்கே காட்டப்படும்.")}</p><p className="mt-4"><Pending>{t("Certificates to be supplied", "சான்றிதழ்கள் வழங்கப்படும்")}</Pending></p></>}
            </div>
          </details>
        </div>
      </section>

      <section className={`wrap flex flex-col items-center text-center ${gap}`}>
        <h2 className="type-1 max-w-[11em] [&:lang(ta)]:max-w-none">{t("Judge it in your own kitchen", "உங்கள் சமையலறையிலேயே சோதித்துப் பாருங்கள்")}</h2>
        <Link href={href(lang, "/products")} className="btn mt-9 bg-leaf text-white hover:bg-bark">{t("Explore Our Products", "தயாரிப்புகளைப் பாருங்கள்")}</Link>
      </section>
    </div>
  );
}
