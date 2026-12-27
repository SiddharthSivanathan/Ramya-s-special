import { getCategory, products, type Product } from "@/data/products";
import { recipes, type Recipe } from "@/data/recipes";

const norm = (s: string) => s.toLowerCase().normalize("NFC");
const words = (q: string) => norm(q).split(/\s+/).filter(Boolean);

const productText = new Map(products.map((p) => {
  const c = getCategory(p.category);
  return [p.slug, norm([p.name.en, p.name.ta, p.short.en, p.short.ta, c.name.en, c.name.ta, p.keywords].join(" "))];
}));
const recipeText = new Map(recipes.map((r) => [r.slug, norm([r.name.en, r.name.ta, r.intro.en, r.intro.ta, r.main].join(" "))]));

export const searchProducts = (q: string): Product[] => {
  const w = words(q);
  const nameHit = (p: Product) => Number(w.some((x) => norm(`${p.name.en} ${p.name.ta}`).includes(x)));
  return products.filter((p) => w.every((x) => productText.get(p.slug)!.includes(x))).sort((a, b) => nameHit(b) - nameHit(a));
};
export const searchRecipes = (q: string): Recipe[] => recipes.filter((r) => words(q).every((x) => recipeText.get(r.slug)!.includes(x)));
