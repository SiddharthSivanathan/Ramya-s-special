import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { StepList } from "@/components/StepList";
import { JsonLd } from "@/components/ui";
import { getProduct } from "@/data/products";
import { difficulties, getRecipe, recipes } from "@/data/recipes";
import { photo } from "@/lib/asset";
import { href, pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => recipes.map((r) => ({ slug: r.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang = asLang(l), r = getRecipe(slug);
  return r ? seo(lang, `/recipes/${slug}`, r.name[lang], r.intro[lang], photo(r.photo)) : {};
}

export default async function RecipePage({ params }: Props) {
  const { lang: l, slug } = await params;
  const lang = asLang(l), t = pick(lang), r = getRecipe(slug);
  if (!r) notFound();
  const facts = [[t("Time", "நேரம்"), `${r.minutes} ${t("minutes", "நிமிடங்கள்")}`], [t("Difficulty", "கடினம்"), difficulties[r.difficulty][lang]], [t("Serves", "பரிமாறுவது"), `${r.serves} ${t("people", "பேருக்கு")}`]];
  const next = recipes[(recipes.indexOf(r) + 1) % recipes.length];
  return (
    <article>
      <header className="wrap grid items-center gap-x-[5vw] gap-y-12 pb-16 pt-28 lg:min-h-svh lg:grid-cols-[1.1fr_1fr] lg:pb-20">
        <div>
          <Link href={href(lang, "/recipes")} className="link text-leaf">{t("All recipes", "அனைத்து குறிப்புகள்")}</Link>
          <h1 className="type-display enter mt-7">{r.name[lang]}</h1>
          <p className="lede enter mt-7 max-w-[42ch] text-bark-soft" style={{ "--d": "120ms" } as React.CSSProperties}>{r.intro[lang]}</p>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-4 border-t border-bark/15 pt-6">
            {facts.map(([k, v], i) => <div key={k} className="enter" style={{ "--d": `${220 + i * 100}ms` } as React.CSSProperties}><dt className="label text-leaf">{k}</dt><dd className="serif type-3 mt-1">{v}</dd></div>)}
          </dl>
        </div>
        <div className="enter plate relative mx-auto aspect-square w-[min(100%-1rem,38rem)] overflow-hidden rounded-full" style={{ "--d": "160ms" } as React.CSSProperties}><Image src={photo(`plate-${r.photo}`)} alt={r.name[lang]} fill preload sizes="(min-width: 1024px) 38rem, 90vw" className="object-cover" /></div>
      </header>
      <section className="wrap grid gap-x-[6vw] gap-y-16 border-t border-bark/15 py-[clamp(4rem,3rem+4vw,7.5rem)] lg:grid-cols-[1fr_1.5fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="type-2">{t("Ingredients", "தேவையான பொருட்கள்")}</h2>
          <p className="mt-3 text-bark-soft">{t("Tick each one as you lay it out.", "எடுத்து வைத்ததும் ஒவ்வொன்றையும் குறியுங்கள்.")}</p>
          <ul className="mt-6">{r.ingredients.map((x) => <li key={x.en} className="border-t border-bark/15 last:border-b"><label className="flex cursor-pointer gap-4 py-3 font-sans! leading-snug has-checked:text-bark-soft has-checked:line-through"><input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-leaf" />{x[lang]}</label></li>)}</ul>
        </div>
        <div>
          <h2 className="type-2 mb-8">{t("Method", "செய்முறை")}</h2>
          <StepList steps={r.steps.map((s) => s[lang])} />
        </div>
      </section>
      <section className="wrap border-t border-bark/15 py-[clamp(4rem,3rem+4vw,7.5rem)]">
        <h2 className="type-2 max-w-[16em]">{t(`Masalas for ${r.name.en}`, `${r.name.ta}: தேவையான மசாலாக்கள்`)}</h2>
        <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">{r.products.map((s) => <li key={s}><ProductCard product={getProduct(s)!} lang={lang} /></li>)}</ul>
      </section>
      <div className="wrap pb-[clamp(4rem,3rem+4vw,7.5rem)]">
        <Link href={href(lang, `/recipes/${next.slug}`)} className="group flex flex-wrap items-center gap-x-10 gap-y-8 border-t border-bark/15 pt-[clamp(3rem,2rem+3vw,5rem)]">
          <span className="plate relative block size-40 shrink-0 overflow-hidden rounded-full lg:size-56"><Image src={photo(`plate-${next.photo}`)} alt="" fill sizes="14rem" className="object-cover transition-transform duration-1000 ease-out-soft group-hover:scale-108" /></span>
          <span><span className="label block text-leaf">{t("Next recipe", "அடுத்த குறிப்பு")}</span><span className="serif type-1 mt-2 block">{next.name[lang]}</span></span>
        </Link>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Recipe", name: r.name[lang], description: r.intro[lang], image: new URL(photo(r.photo), site.url).href, inLanguage: lang, totalTime: `PT${r.minutes}M`, recipeYield: `${r.serves}`, author: { "@type": "Organization", name: site.name },
        recipeIngredient: r.ingredients.map((x) => x[lang]), recipeInstructions: r.steps.map((s) => ({ "@type": "HowToStep", text: s[lang] })) }} />
    </article>
  );
}
