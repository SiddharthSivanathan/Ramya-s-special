import type { Metadata } from "next";
import { href, isLang, type Lang } from "./i18n";
import { site } from "./site";

/** Narrow the [lang] segment; the layout has already rejected anything else. */
export const asLang = (v: string): Lang => (isLang(v) ? v : "en");

export function seo(lang: Lang, path: string, title: string, description: string, image = "/og.jpg"): Metadata {
  const full = path === "/" ? title : `${title} | ${site.name}`;
  return {
    title: full,
    description,
    alternates: { canonical: href(lang, path), languages: { en: path, ta: href("ta", path), "x-default": path } },
    openGraph: { title: full, description, url: href(lang, path), siteName: site.name, locale: lang === "ta" ? "ta_IN" : "en_IN", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}
