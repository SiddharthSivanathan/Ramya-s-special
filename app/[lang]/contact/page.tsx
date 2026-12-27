import { Mail, MapPin, Phone, Share2, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Pending, SocialIcon, Socials } from "@/components/ui";
import { pack } from "@/lib/asset";
import { pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";
import { site } from "@/lib/site";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang), t = pick(lang);
  return seo(lang, "/contact", t("Contact Us", "தொடர்பு"), t("Contact Ramya's Special by WhatsApp or enquiry form.", "வாட்ஸ்அப் அல்லது படிவம் மூலம் Ramya's Special ஐத் தொடர்பு கொள்ளுங்கள்."));
}
export default async function ContactPage({ params }: Props) {
  const lang = asLang((await params).lang), t = pick(lang);
  const rows: [LucideIcon, string, ReactNode][] = [
    [MapPin, t("Address", "முகவரி"), site.address ? <address className="not-italic">{site.address[lang]}</address> : <Pending>{t("To be added", "சேர்க்கப்படும்")}</Pending>],
    [Phone, t("Phone", "தொலைபேசி"), site.phone ? <a className="link" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a> : <Pending>{t("To be added", "சேர்க்கப்படும்")}</Pending>],
    [Mail, t("Business email", "வணிக மின்னஞ்சல்"), site.email ? <a className="link" href={`mailto:${site.email}`}>{site.email}</a> : <Pending>{t("To be added", "சேர்க்கப்படும்")}</Pending>],
    [Share2, t("Social media", "சமூக ஊடகங்கள்"), <Socials key="s" lang={lang} />],
  ];
  return (
    <>
      <div className="wrap grid items-stretch gap-x-[clamp(3rem,6vw,7rem)] gap-y-12 pt-32 lg:grid-cols-[1fr_1.1fr] lg:pt-40">
        <div className="flex flex-col">
          <h1 className="type-1 enter text-chilli">{t("Talk to us", "எங்களுடன் பேசுங்கள்")}</h1>
          <p className="lede mt-5 max-w-[38ch] text-bark-soft">{t("About a product, a recipe or stocking the range. WhatsApp is the quickest way.", "தயாரிப்பு, சமையல் குறிப்பு, விற்பனை என எதுவானாலும் கேளுங்கள். வாட்ஸ்அப்பில் விரைவாகத் தொடர்பு கொள்ளலாம்.")}</p>
          <a href={whatsappUrl(generalMessage(lang))} target="_blank" rel="noopener noreferrer" className="btn mt-7 self-start bg-leaf text-white hover:bg-bark"><SocialIcon name="whatsapp" />{t("Chat on WhatsApp", "வாட்ஸ்அப்பில் பேசுங்கள்")}</a>
          <div className="relative mx-auto mt-12 flex w-full max-w-[25rem] items-end justify-center lg:mx-0 lg:mt-auto lg:pt-10">
            <span aria-hidden className="absolute inset-x-[6%] bottom-0 h-5 translate-y-1/2 rounded-[50%] bg-bark/25 blur-xl" />
            <Image src={pack("rasam-powder")} alt={t("Rasam Powder pouch", "ரசப் பொடி பை")} width={666} height={1067} preload sizes="(min-width: 1024px) 9rem, 32vw" className="relative h-auto w-[34%]" />
            <Image src={pack("sambar-powder")} alt={t("Sambar Powder pouch", "சாம்பார் பொடி பை")} width={795} height={1193} preload sizes="(min-width: 1024px) 11rem, 42vw" className="relative z-10 -mx-[3%] h-auto w-[43%]" />
            <Image src={pack("chilli-powder")} alt={t("Chilli Powder pouch", "மிளகாய்த் தூள் பை")} width={586} height={1002} preload sizes="(min-width: 1024px) 8rem, 30vw" className="relative h-auto w-[31%]" />
          </div>
        </div>
        <section aria-labelledby="write" className="rounded-[1.75rem] bg-sand px-5 py-10 sm:p-12 lg:rounded-[2.25rem] lg:p-14">
          <h2 id="write" className="type-2">{t("Send a message", "செய்தி அனுப்புங்கள்")}</h2>
          <div className="mt-9"><EnquiryForm lang={lang} kind="contact" /></div>
        </section>
      </div>

      <dl className="wrap grid gap-y-10 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-24">
        {rows.map(([Icon, k, v], i) => (
          <div key={k} className={`flex flex-col items-center gap-3 px-4 text-center ${i ? "lg:border-l lg:border-[#b9791f]/40" : ""}`}>
            <dt className="flex flex-col items-center gap-4 font-semibold"><span aria-hidden className="grid size-14 place-items-center rounded-full border border-[#b9791f]/60 text-chilli"><Icon className="size-6" strokeWidth={1.5} /></span>{k}</dt>
            <dd className="text-bark-soft">{v}</dd>
          </div>
        ))}
      </dl>

      <section aria-label={t("Location", "இருப்பிடம்")} className="px-2.5 pb-2.5 lg:px-4 lg:pb-4">
        {site.mapsQuery ? (
          <iframe title={t("Map to Ramya's Special", "Ramya's Special இருப்பிட வரைபடம்")} src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&hl=${lang}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[28rem] w-full rounded-[1.75rem] border-0 lg:rounded-[2.5rem]" />
        ) : (
          <div className="grid h-48 place-items-center rounded-[1.75rem] bg-sand px-5 text-center lg:rounded-[2.5rem]"><Pending>{t("Google Map appears here once the address is confirmed", "முகவரி உறுதியானதும் கூகுள் வரைபடம் இங்கே தோன்றும்")}</Pending></div>
        )}
      </section>
    </>
  );
}
