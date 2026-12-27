import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { recipes } from "@/data/recipes";
import { href } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/brand", "/products", "/products/compare", "/recipes", "/quality", "/partner", "/contact", "/privacy", "/terms",
    ...products.map((p) => `/products/${p.slug}`), ...recipes.map((r) => `/recipes/${r.slug}`)];
  return paths.flatMap((p) => (["en", "ta"] as const).map((l) => ({
    url: site.url + href(l, p),
    alternates: { languages: { en: site.url + p, ta: site.url + href("ta", p) } },
  })));
}
