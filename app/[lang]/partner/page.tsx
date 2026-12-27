import type { Metadata } from "next";
import { Package, Store, Truck } from "lucide-react";
import Image from "next/image";
import { EnquiryForm } from "@/components/EnquiryForm";
import { pack } from "@/lib/asset";
import { pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang), t = pick(lang);
  return seo(lang, "/partner", t("Business Partnership", "வணிகக் கூட்டு"), t("Distribution, wholesale and retail enquiries for Ramya's Special masalas and spice powders.", "Ramya's Special மசாலாக்களுக்கான விநியோகம், மொத்த, சில்லறை விற்பனை விசாரணைகள்."));
}
export default async function PartnerPage({ params }: Props) {
  const lang = asLang((await params).lang), t = pick(lang);
  const ways = [
    { icon: Truck, type: "distributor", name: t("Distribution", "விநியோகம்"), text: t("For businesses that supply shops across a town, district or region.", "ஒரு நகரம், மாவட்டம் அல்லது பகுதி முழுவதும் கடைகளுக்கு விநியோகிப்பவர்களுக்கு."), cta: t("Become a Distributor", "விநியோகஸ்தர் ஆகுங்கள்") },
    { icon: Package, type: "wholesaler", name: t("Wholesale", "மொத்த விற்பனை"), text: t("For bulk buyers, hotels, restaurants and caterers.", "மொத்தமாக வாங்குபவர்கள், ஹோட்டல்கள், உணவகங்கள், கேட்டரிங் நிறுவனங்களுக்கு."), cta: t("Wholesale Enquiry", "மொத்த விற்பனை விசாரணை") },
    { icon: Store, type: "retailer", name: t("Retail", "சில்லறை விற்பனை"), text: t("For supermarkets, grocery stores and neighbourhood shops.", "சூப்பர் மார்க்கெட்டுகள், மளிகைக் கடைகள், அருகாமைக் கடைகளுக்கு."), cta: t("Retail Enquiry", "சில்லறை விற்பனை விசாரணை") },
  ];
  return (
    <div>
      <header className="wrap grid items-center gap-x-16 gap-y-14 pb-20 pt-32 lg:min-h-[88svh] lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-28">
        <div>
          <h1 className="type-1 enter max-w-[9em] [&:lang(ta)]:max-w-none">{t("Become Our Business Partner.", "எங்கள் வணிகக் கூட்டாளர் ஆகுங்கள்.")}</h1>
          <p className="lede enter mt-7 max-w-[40ch] text-bark-soft" style={{ "--d": "120ms" } as React.CSSProperties}>{t("Partner with us and bring authentic Indian flavours to more customers.", "எங்களுடன் இணைந்து, உண்மையான இந்தியச் சுவையை இன்னும் பலரிடம் கொண்டு செல்லுங்கள்.")}</p>
          <p className="enter mt-10" style={{ "--d": "220ms" } as React.CSSProperties}><a href="#enquiry" className="btn bg-leaf text-white hover:bg-bark">{t("Send an enquiry", "விசாரணை அனுப்புங்கள்")}</a></p>
        </div>
        <div className="enter relative mx-auto flex w-full max-w-[33rem] items-end justify-center" style={{ "--d": "160ms" } as React.CSSProperties}>
          <span aria-hidden className="absolute inset-x-[6%] bottom-0 h-6 translate-y-1/2 rounded-[50%] bg-bark/25 blur-xl" />
          <Image src={pack("turmeric-powder")} alt={t("Turmeric Powder pouch", "மஞ்சள் தூள் பை")} width={512} height={926} preload sizes="(min-width: 1024px) 13vw, 30vw" className="relative h-auto w-[31%]" />
          <Image src={pack("sambar-powder")} alt={t("Sambar Powder pouch", "சாம்பார் பொடி பை")} width={795} height={1193} preload sizes="(min-width: 1024px) 18vw, 42vw" className="relative z-10 -mx-[3%] h-auto w-[44%]" />
          <Image src={pack("garam-masala")} alt={t("Garam Masala pouch", "கரம் மசாலா பை")} width={472} height={866} preload sizes="(min-width: 1024px) 13vw, 30vw" className="relative h-auto w-[31%]" />
        </div>
      </header>

      <section className="wrap pb-[clamp(5rem,3.5rem+5vw,9rem)]">
        <h2 className="type-2">{t("Three ways to work with us", "எங்களுடன் இணைய மூன்று வழிகள்")}</h2>
        <ul className="mt-12 grid gap-x-14 gap-y-12 md:grid-cols-3">
          {ways.map(({ icon: Icon, type, name, text, cta }) => (
            <li key={type} className="flex flex-col items-start border-t border-leaf/40 pt-8">
              <Icon className="size-8 text-leaf" strokeWidth={1.25} aria-hidden />
              <h3 className="type-3 mt-6">{name}</h3>
              <p className="mt-3 max-w-[34ch] text-bark-soft">{text}</p>
              <a href="#enquiry" data-business-type={type} className="link mt-6 text-leaf">{cta}</a>
            </li>
          ))}
        </ul>
      </section>

      <section id="enquiry" className="wrap scroll-mt-16 pb-[clamp(5rem,3.5rem+5vw,9rem)]">
        <div className="grid gap-x-20 gap-y-12 border-t border-bark/15 pt-[clamp(3.5rem,2.5rem+3vw,6rem)] lg:grid-cols-[1fr_1.7fr]">
          <div>
            <h2 className="type-2 max-w-[9em]">{t("Tell us about your business", "உங்கள் வணிகத்தைப் பற்றிச் சொல்லுங்கள்")}</h2>
            <p className="mt-5 max-w-[36ch] text-bark-soft">{t("It helps to mention the area you cover, the powders you need most and how often you reorder.", "நீங்கள் செயல்படும் பகுதி, அதிகம் தேவைப்படும் பொடிகள், எவ்வளவு நாளுக்கு ஒருமுறை ஆர்டர் செய்வீர்கள் என்பதைக் குறிப்பிட்டால் உதவியாக இருக்கும்.")}</p>
          </div>
          <div className="bg-sand px-5 py-10 sm:p-10 lg:p-14"><EnquiryForm lang={lang} kind="business" /></div>
        </div>
      </section>
    </div>
  );
}
