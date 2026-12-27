import type { Metadata } from "next";
import Link from "next/link";
import { RecipeFinder } from "@/components/RecipeFinder";
import { recipes } from "@/data/recipes";
import { href, pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang), t = pick(lang);
  return seo(lang, "/recipes", t("Recipes", "சமையல் குறிப்புகள்"), t("Sambar, Chicken Chettinad, mutton curry, pepper rasam, fish curry, kurma and channa masala, with step-by-step instructions.", "சாம்பார், செட்டிநாடு சிக்கன், மட்டன் குழம்பு, மிளகு ரசம், மீன் குழம்பு, குருமா, சன்னா மசாலா செய்முறைகள்."));
}
export default async function RecipesPage({ params }: Props) {
  const lang = asLang((await params).lang), t = pick(lang);
  const menu = [
    { name: t("Vegetarian", "சைவம்"), list: recipes.filter((r) => r.categories.includes("vegetarian")) },
    { name: t("Non-Vegetarian", "அசைவம்"), list: recipes.filter((r) => r.categories.includes("non-vegetarian")) },
  ];
  return (
    <div>
      <RecipeFinder lang={lang} heading={<header>
        <h1 className="type-2 enter">{t("What is on your plate today?", "இன்று உங்கள் தட்டில் என்ன?")}</h1>
        <p className="enter mt-3 max-w-[60ch] text-bark-soft" style={{ "--d": "100ms" } as React.CSSProperties}>{t("Turn the thali, or tell us what you have in the kitchen.", "தட்டைச் சுழற்றுங்கள், அல்லது சமையலறையில் உள்ளதைச் சொல்லுங்கள்.")}</p>
      </header>} />
      <section className="wrap py-[clamp(5rem,3.5rem+5vw,9rem)]">
        <h2 className="type-2 text-center">{t("The full menu", "முழு உணவுப் பட்டியல்")}</h2>
        <div className="mx-auto mt-14 grid max-w-[74rem] gap-x-24 gap-y-14 lg:grid-cols-2">
          {menu.map((m) => (
            <div key={m.name}>
              <h3 className="label border-b border-leaf/40 pb-3 text-leaf">{m.name}</h3>
              <ul className="mt-3">
                {m.list.map((r) => (
                  <li key={r.slug}>
                    <Link href={href(lang, `/recipes/${r.slug}`)} className="group block py-4">
                      <span className="flex items-baseline gap-3"><span className="serif type-3 transition-colors group-hover:text-leaf">{r.name[lang]}</span><span aria-hidden className="min-w-6 flex-1 border-b-2 border-dotted border-bark/25" /><span className="label shrink-0">{r.minutes} {t("min", "நிமி.")}</span></span>
                      <span className="mt-1.5 block max-w-[46ch] text-bark-soft">{r.intro[lang]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
