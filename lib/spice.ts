import type { Product } from "@/data/products";

/** The spice shown with each product. Swaps the softer photographs for ones sharp and bright enough to sit behind a pack. */
const bright: Record<string, string> = { "texture-tempering": "chilli-texture", "texture-garam": "texture-coriander", "chilli-dark": "chilli-texture", "chilli-dried": "texture-pepper", "curry-leaves": "texture-turmeric" };
export const spiceOf = (p: Product) => bright[p.texture] ?? p.texture;
