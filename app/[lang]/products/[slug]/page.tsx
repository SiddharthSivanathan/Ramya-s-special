import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { JsonLd, Pending, SocialIcon } from "@/components/ui";
import { getCategory, getProduct, products } from "@/data/products";
import { recipesFor } from "@/data/recipes";
import { pack, photo } from "@/lib/asset";
import { href, pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";
import { site } from "@/lib/site";
import { productMessage, whatsappUrl } from "@/lib/whatsapp";

type Props = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = asLang(l), p = getProduct(slug);
  return p ? seo(lang, `/products/${slug}`, p.name[lang], p.short[lang]) : {};
}

export default async function ProductPage({ params }: Props) {
  const { lang: l, slug } = await params;
  const lang = asLang(l), t = pick(lang), p = getProduct(slug);
  if (!p) notFound();
  const cat = getCategory(p.category);
  const cooked = recipesFor(slug);
  const related = [...products.filter((x) => x.slug !== slug && x.category === p.category), ...products.filter((x) => x.category !== p.category && cooked.some((r) => r.products.includes(x.slug)))].slice(0, 4);
  const h2 = "type-3 mb-3";
  const block = "border-t border-bark/20 py-9";
  const imageUrl = new URL(p.pack ? pack(p.pack) : photo(p.photos[0]), site.url).href;

  return (
    <>
      <div>
        <div className="lg:grid lg:grid-cols-2">
          <div className="pt-[5.25rem] lg:pt-0"><ProductGallery product={p} lang={lang} /></div>
          <div className="px-5 pb-16 pt-8 lg:px-[5vw] lg:pt-36">
            <nav aria-label={t("Breadcrumb", "வழித்தடம்")} className="label mb-6 text-bark-soft">
              <Link href={href(lang, "/products")} className="inline-block py-2 hover:text-chilli">{t("Our Products", "தயாரிப்புகள்")}</Link>
              <span aria-hidden className="mx-2">/</span>
              <Link href={`${href(lang, "/products")}?category=${cat.id}`} className="inline-block py-2 hover:text-chilli">{cat.name[lang]}</Link>
            </nav>
            <h1 className="type-1 enter text-chilli">{p.name[lang]}</h1>
            <p className="lede enter mt-6 max-w-[40ch]" style={{ "--d": "120ms" } as React.CSSProperties}>{p.short[lang]}</p>
            <ul className="mt-7 space-y-2.5">
              {p.highlights.map((h) => <li key={h.en} className="flex gap-3"><Check className="mt-1 size-5 shrink-0 text-leaf" strokeWidth={2.5} aria-hidden />{h[lang]}</li>)}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
              <h2 className="type-3">{t("Available sizes", "கிடைக்கும் அளவுகள்")}</h2>
              {p.sizes ? p.sizes.map((s) => <span key={s} className="border border-bark/40 px-3 py-1">{s}</span>) : <Pending>{t("To be confirmed", "உறுதி செய்யப்படும்")}</Pending>}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappUrl(productMessage(lang, p.name[lang]))} target="_blank" rel="noopener noreferrer" data-magnetic className="btn btn-primary"><SocialIcon name="whatsapp" />{t("WhatsApp Enquiry", "வாட்ஸ்அப் விசாரணை")}</a>
              <Link href={`${href(lang, "/products/compare")}?items=${slug}`} className="btn btn-line">{t("Compare", "ஒப்பிடுக")}</Link>
            </div>

            <div className="mt-14">
              <section className={block}><h2 className={h2}>{t("Product Overview", "தயாரிப்பு பற்றி")}</h2><p>{p.overview[lang]}</p></section>
              <section className={block}><h2 className={h2}>{t("Ingredients", "சேர்மானங்கள்")}</h2><p>{p.ingredients?.[lang] ?? <Pending>{t("To be added from the printed label", "அச்சிட்ட லேபிளிலிருந்து சேர்க்கப்படும்")}</Pending>}</p></section>
              <section className={block}>
                <h2 className={h2}>{t("Nutritional Information", "ஊட்டச்சத்து விவரம்")}</h2>
                {p.nutrition ? (
                  <table className="w-full max-w-md"><caption className="pb-2 text-left text-bark-soft">{t("Per 100 g", "100 கிராமில்")}</caption>
                    <tbody>{p.nutrition.map((n) => <tr key={n.label.en} className="border-t border-bark/15"><th scope="row" className="py-2 text-left font-medium">{n.label[lang]}</th><td className="py-2 text-right">{n.per100g}</td></tr>)}</tbody></table>
                ) : <Pending>{t("To be added from the laboratory report", "ஆய்வக அறிக்கையிலிருந்து சேர்க்கப்படும்")}</Pending>}
              </section>
              <section className={block}><h2 className={h2}>{t("Preparation Instructions", "பயன்படுத்தும் முறை")}</h2><p>{p.use[lang]}</p></section>
              <section className={block}><h2 className={h2}>{t("Storage Instructions", "சேமிக்கும் முறை")}</h2><p>{t("Keep in a cool, dry place away from direct sunlight. Close the pack after each use, or move the powder to an airtight container, and always use a dry spoon.", "நேரடி சூரிய ஒளி படாத, குளிர்ந்த, உலர்ந்த இடத்தில் வைக்கவும். ஒவ்வொரு முறையும் பொதியை மூடவும் அல்லது காற்றுப்புகாத டப்பாவில் மாற்றவும். எப்போதும் உலர்ந்த கரண்டியைப் பயன்படுத்தவும்.")}</p></section>
              <section className={block}><h2 className={h2}>{t("Packaging Information", "பொதி விவரம்")}</h2>
                {p.box ? <p>{t("Shown in two formats: a stand-up pouch with a zip closure, and a carton. Net weights will be listed once confirmed.", "இரண்டு வடிவங்களில் காட்டப்பட்டுள்ளது: ஜிப் மூடியுடன் நிற்கும் பை, அட்டைப்பெட்டி. நிகர எடை உறுதியானதும் சேர்க்கப்படும்.")}</p>
                  : <Pending>{t("Pack photograph and formats to be supplied", "பொதிப் படமும் வடிவ விவரங்களும் சேர்க்கப்படும்")}</Pending>}
              </section>
            </div>
          </div>
        </div>
      </div>

      {cooked.length > 0 && (
        <section className="px-2.5 lg:px-4">
          <div className="grid items-center gap-x-14 gap-y-9 overflow-hidden rounded-[1.75rem] bg-sand py-12 lg:grid-cols-[1fr_2.1fr] lg:rounded-[2.5rem] lg:py-16">
            <h2 className="type-2 px-5 sm:px-9 lg:pl-14 lg:pr-0">{t(`Cook with ${p.name.en}`, `${p.name.ta} கொண்டு சமைக்க`)}</h2>
            <ul className="no-bar relative flex snap-x gap-5 overflow-x-auto scroll-px-5 px-5 sm:px-9 lg:pl-0 lg:pr-14">
              {cooked.map((r) => (
                <li key={r.slug} className="w-[78vw] shrink-0 snap-start sm:w-[24rem]">
                  <Link href={href(lang, `/recipes/${r.slug}`)} data-cursor={t("Cook this", "சமைக்க")} className="group block">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.35rem]"><Image src={photo(r.photo)} alt="" fill sizes="(min-width: 640px) 24rem, 78vw" className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105" /></span>
                    <span className="serif type-3 mt-4 block">{r.name[lang]}</span><span className="label mt-1 block text-bark-soft">{r.minutes} {t("minutes", "நிமிடங்கள்")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <section className="section">
        <div className="wrap">
          <h2 className="type-2 mb-10 text-chilli">{t("Related Products", "தொடர்புடைய தயாரிப்புகள்")}</h2>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{related.map((x) => <li key={x.slug}><ProductCard product={x} lang={lang} /></li>)}</ul>
        </div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: `${site.name} ${p.name.en}`, description: p.short[lang], category: cat.name.en, image: imageUrl, brand: { "@type": "Brand", name: site.name } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: t("Our Products", "தயாரிப்புகள்"), item: site.url + href(lang, "/products") },
        { "@type": "ListItem", position: 2, name: p.name[lang], item: site.url + href(lang, `/products/${slug}`) }] }} />
    </>
  );
}
