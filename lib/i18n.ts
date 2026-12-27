export const LANGS = ["en", "ta"] as const;
export type Lang = (typeof LANGS)[number];
/** A string in both site languages. */
export type L = { en: string; ta: string };

export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);

/** `const t = pick(lang); t("Home", "முகப்பு")` keeps both languages side by side in the markup. */
export const pick = (lang: Lang) => (en: string, ta: string) => (lang === "ta" ? ta : en);

export const href = (lang: Lang, path: string) =>
  lang === "ta" ? (path === "/" ? "/ta" : `/ta${path}`) : path;

/** Language-free path, whether it came from the browser (/products) or a prerender (/en/products). */
export const barePath = (pathname: string) => pathname.replace(/^\/(en|ta)(?=\/|$)/, "") || "/";
