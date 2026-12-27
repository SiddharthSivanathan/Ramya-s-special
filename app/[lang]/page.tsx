import type { Metadata } from "next";
import Link from "next/link";
import { CategoryIndex } from "@/components/home/CategoryIndex";
import { Hero } from "@/components/home/Hero";
import { ProductStage } from "@/components/home/ProductStage";
import { Welcome } from "@/components/home/Welcome";
import { Reasons } from "@/components/home/Reasons";
import { Testimonials } from "@/components/home/Testimonials";
import { ProcessJourney } from "@/components/ProcessJourney";
import { realTestimonials } from "@/data/content";
import { href, pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang), t = pick(lang);
  return seo(lang, "/", t("Ramya's Special | Indian Masala Blends and Spice Powders", "Ramya's Special | மசாலா பொடிகள், மசாலாத் தூள்கள்"),
    t("Sambar powder, rasam powder, garam masala, chilli, turmeric and more. Explore the Ramya's Special range, recipes and wholesale partnership.", "சாம்பார் பொடி, ரசப் பொடி, கரம் மசாலா, மிளகாய், மஞ்சள் தூள் மற்றும் பல. தயாரிப்புகள், சமையல் குறிப்புகள், மொத்த விற்பனை விவரங்கள்."));
}

export default async function Home({ params }: Props) {
  const lang = asLang((await params).lang), t = pick(lang);
  return (
    <>
      <Hero lang={lang} />

      <Welcome lang={lang} />

      <CategoryIndex lang={lang} />

      <section className="py-20 lg:py-28">
        <div className="wrap">
          <h2 data-lines className="type-1 mb-10 text-center lg:mb-12">{t("Why cooks reach for Ramya's", "ஏன் Ramya's?")}</h2>
          <Reasons lang={lang} />
        </div>
      </section>

      <ProductStage lang={lang} heading={t("Start with these", "இவற்றிலிருந்து தொடங்குங்கள்")} />

      <ProcessJourney lang={lang} heading={
        <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.3fr_1fr]">
          <h2 className="type-2">{t("From whole spice to sealed pack", "முழு மசாலாவிலிருந்து மூடிய பொதி வரை")}</h2>
          <div className="text-[0.97rem] lg:justify-self-end">
            <p className="max-w-[44ch] text-bark-soft">{t("Six steps, in order. Photographs are representative until our own factory images are added.", "வரிசையாக ஆறு படிகள். எங்கள் தொழிற்சாலைப் படங்கள் சேர்க்கப்படும் வரை இவை மாதிரிப் படங்கள்.")}</p>
            <Link href={href(lang, "/quality")} className="link mt-3 inline-block">{t("How we work", "எங்கள் செயல்முறை")}</Link>
          </div>
        </div>} />

      {realTestimonials.length > 0 && (
        <section className="section">
          <div className="wrap"><h2 className="label mb-10">{t("From other kitchens", "மற்ற சமையலறைகளிலிருந்து")}</h2><Testimonials lang={lang} /></div>
        </section>
      )}
    </>
  );
}
