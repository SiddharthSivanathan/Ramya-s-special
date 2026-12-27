"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, pick } from "@/lib/i18n";
export default function NotFound() {
  const lang = /^\/ta(\/|$)/.test(usePathname()) ? "ta" : "en", t = pick(lang);
  return (
    <div className="wrap grid min-h-[80svh] content-center pt-28">
      <title>{`${t("Page not found", "பக்கம் கிடைக்கவில்லை")} | Ramya's Special`}</title>
      <h1 className="type-hero max-w-[12em]">{t("This page has gone off the boil", "இந்தப் பக்கம் கிடைக்கவில்லை")}</h1>
      <p className="lede mt-4 max-w-[44ch] text-bark-soft">{t("The address may have changed. The products and recipes are still where they were.", "முகவரி மாறியிருக்கலாம். தயாரிப்புகளும் சமையல் குறிப்புகளும் அதே இடத்தில் உள்ளன.")}</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href={href(lang, "/products")} className="btn btn-primary">{t("Our Products", "தயாரிப்புகள்")}</Link><Link href={href(lang, "/recipes")} className="btn btn-line">{t("Recipes", "சமையல் குறிப்புகள்")}</Link></div>
    </div>
  );
}
