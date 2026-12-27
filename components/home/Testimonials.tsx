"use client";

import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useState } from "react";
import { realTestimonials as testimonials } from "@/data/content";
import { getProduct } from "@/data/products";
import { pick, type Lang } from "@/lib/i18n";

export function Testimonials({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [i, setI] = useState(0);
  const item = testimonials[i];
  const go = (d: number) => setI((v) => (v + d + testimonials.length) % testimonials.length);
  const arrow = "grid size-12 place-items-center rounded-full border border-bark transition-colors hover:bg-bark hover:text-cream";
  return (
    <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
      <div aria-live="polite" className="min-h-[24rem] sm:min-h-[20rem]">
          <figure key={i} className="enter">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex gap-1 text-turmeric" role="img" aria-label={t(`${item.rating} out of 5 stars`, `5 இல் ${item.rating} நட்சத்திரங்கள்`)}>
                {Array.from({ length: 5 }, (_, n) => <Star key={n} className="size-5" fill={n < item.rating ? "currentColor" : "none"} aria-hidden />)}
              </span>
            </div>
            <blockquote className="serif type-1 mt-7 max-w-[17em]">{item.text[lang]}</blockquote>
            <figcaption className="label mt-7 text-bark-soft">{item.name[lang]}, {getProduct(item.product)!.name[lang]}</figcaption>
          </figure>
      </div>
      {testimonials.length > 1 && <div className="flex gap-2">
        <button type="button" className={arrow} onClick={() => go(-1)} aria-label={t("Previous feedback", "முந்தைய கருத்து")}><ArrowLeft aria-hidden /></button>
        <button type="button" className={arrow} onClick={() => go(1)} aria-label={t("Next feedback", "அடுத்த கருத்து")}><ArrowRight aria-hidden /></button>
      </div>}
    </div>
  );
}
