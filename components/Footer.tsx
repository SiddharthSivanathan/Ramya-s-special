import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/products";
import { pack } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";
import { nav } from "./nav";
import { Logo, Pending, SocialIcon, Socials, Wave } from "./ui";

export function Footer({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const link = "inline-block py-1 text-cream/85 transition-colors hover:text-cream hover:underline underline-offset-4";
  const h = "serif mb-4 text-[1.45rem] leading-tight text-turmeric [&:lang(ta)]:text-[1.15rem]";
  return (
    <footer className="relative overflow-hidden">
      {/* The packs stand on the wave printed across their own fronts: an orange edge, then the leaf-green ground. */}
      <div className="relative isolate pt-16 lg:pt-24">
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10">
          <Wave className="translate-y-px text-bean" />
          <Wave className="absolute inset-x-0 -bottom-px translate-y-3 text-[#343e1c] lg:translate-y-4" />
        </div>
        <div className="wrap grid items-end gap-x-12 gap-y-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="lg:pb-[clamp(6rem,10vw,10rem)]">
            <p className="serif type-1 text-chilli">{t("What’s cooking?", "இன்று என்ன சமையல்?")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={href(lang, "/products")} className="btn btn-primary">{t("Explore Our Products", "தயாரிப்புகளைக் காண்க")}</Link>
              <Link href={href(lang, "/recipes")} className="btn btn-line">{t("Find a recipe", "சமையல் குறிப்பு தேடுக")}</Link>
            </div>
          </div>
          <div aria-hidden className="relative mx-auto flex w-full max-w-[17rem] items-end justify-center lg:mr-[7%] lg:max-w-[20rem]">
            <span className="absolute inset-x-[5%] bottom-0 h-5 translate-y-1/2 rounded-[50%] bg-bark/55 blur-lg" />
            <Image src={pack("turmeric-powder")} alt="" width={512} height={926} sizes="11rem" className="relative h-auto w-[45%]" />
            <Image src={pack("garam-masala")} alt="" width={472} height={866} sizes="11rem" className="relative z-10 -ml-[2%] h-auto w-[45%]" />
          </div>
        </div>
      </div>
      <div className="relative bg-[#343e1c] text-cream">
        <div className="wrap grid gap-x-10 gap-y-12 pb-14 pt-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.25fr_1.25fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo className="h-24 w-auto" />
            <p className="mt-6 max-w-[34ch] text-cream/85">{t("Masala blends and spice powders for the Indian kitchen, made for the food people cook every day.", "அன்றாடச் சமையலுக்கான மசாலா கலவைகளும் தனி மசாலாத் தூள்களும்.")}</p>
            <Socials lang={lang} className="mt-6" />
          </div>
          <nav aria-label={t("Footer", "அடிக்குறிப்பு")}>
            <h2 className={h}>{t("Explore", "பக்கங்கள்")}</h2>
            <ul>
              {nav.map((n) => <li key={n.path}><Link href={href(lang, n.path)} className={link}>{n.label[lang]}</Link></li>)}
              <li><Link href={href(lang, "/brand")} className={link}>{t("Brand Identity", "பிராண்ட் அடையாளம்")}</Link></li>
            </ul>
          </nav>
          <div>
            <h2 className={h}>{t("Product range", "தயாரிப்பு வகைகள்")}</h2>
            <ul>
              {categories.map((c) => <li key={c.id}><Link href={`${href(lang, "/products")}?category=${c.id}`} className={link}>{c.name[lang]}</Link></li>)}
              <li><Link href={href(lang, "/products/compare")} className={link}>{t("Compare products", "தயாரிப்புகளை ஒப்பிடுக")}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={h}>{t("Contact", "தொடர்பு")}</h2>
            <ul className="space-y-2.5">
              <li>{site.address ? <address className="not-italic text-cream/85">{site.address[lang]}</address> : <Pending>{t("Address to be added", "முகவரி சேர்க்கப்படும்")}</Pending>}</li>
              <li>{site.phone ? <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>{site.phone}</a> : <Pending>{t("Phone to be added", "தொலைபேசி எண் சேர்க்கப்படும்")}</Pending>}</li>
              <li>{site.email ? <a href={`mailto:${site.email}`} className={link}>{site.email}</a> : <Pending>{t("Email to be added", "மின்னஞ்சல் சேர்க்கப்படும்")}</Pending>}</li>
            </ul>
            <a href={whatsappUrl(generalMessage(lang))} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-5"><SocialIcon name="whatsapp" />{t("Chat on WhatsApp", "வாட்ஸ்அப்பில் பேசுங்கள்")}</a>
          </div>
        </div>
        <div className="border-t border-turmeric/30">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 pr-16 label text-cream/80 sm:pr-20">
            <p>© {new Date().getFullYear()} {site.name}. {t("All rights reserved.", "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.")}</p>
            <ul className="flex flex-wrap gap-x-6">
              <li><Link href={href(lang, "/privacy")} className={link}>{t("Privacy Policy", "தனியுரிமைக் கொள்கை")}</Link></li>
              <li><Link href={href(lang, "/terms")} className={link}>{t("Terms and Conditions", "விதிமுறைகள்")}</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
