"use client";

import { usePathname } from "next/navigation";
import { getProduct } from "@/data/products";
import { barePath, pick, type Lang } from "@/lib/i18n";
import { generalMessage, productMessage, whatsappUrl } from "@/lib/whatsapp";
import { SocialIcon } from "./ui";

/** On a product page the message names that product. */
export function FloatingWhatsApp({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const product = getProduct(barePath(usePathname()).match(/^\/products\/([^/]+)$/)?.[1] ?? "");
  const message = product ? productMessage(lang, product.name[lang]) : generalMessage(lang);
  return (
    <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer"
      aria-label={product ? t(`Ask about ${product.name.en} on WhatsApp`, `${product.name.ta} பற்றி வாட்ஸ்அப்பில் கேளுங்கள்`) : t("Chat on WhatsApp", "வாட்ஸ்அப்பில் பேசுங்கள்")}
      className="fixed bottom-4 right-4 z-40 grid size-14 place-items-center rounded-full bg-leaf text-white shadow-[0_10px_24px_-8px_rgb(29_18_12/0.7)] ring-1 ring-cream/40 transition-[background-color,transform] duration-300 hover:scale-105 hover:bg-bark sm:bottom-6 sm:right-6">
      <SocialIcon name="whatsapp" className="size-7" />
    </a>
  );
}
