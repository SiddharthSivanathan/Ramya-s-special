import type { Lang } from "./i18n";
import { site } from "./site";

/** Without a configured number, wa.me opens WhatsApp with the text ready and lets the visitor choose the chat. */
export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.whatsapp ?? ""}?text=${encodeURIComponent(message)}`;

export const productMessage = (lang: Lang, name: string) =>
  lang === "ta"
    ? `வணக்கம், உங்கள் ${name} பற்றி மேலும் அறிய விரும்புகிறேன்.`
    : `Hello, I would like to know more about your ${name} product.`;

export const generalMessage = (lang: Lang) =>
  lang === "ta"
    ? "வணக்கம், Ramya's Special தயாரிப்புகள் பற்றி மேலும் அறிய விரும்புகிறேன்."
    : "Hello, I would like to know more about Ramya's Special products.";
