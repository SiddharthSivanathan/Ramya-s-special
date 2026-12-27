"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { processSteps } from "@/data/content";
import { pack, photo } from "@/lib/asset";
import { pick, type Lang } from "@/lib/i18n";
import { loadGsap, WIDE_MOTION } from "@/lib/motion";

/** One photograph per step, chosen to sit well on cream. The last step shows the real packs instead. */
const SHOTS: { photo: string }[] = [
  { photo: "chilli-dried" }, { photo: "coriander-seeds" }, { photo: "hands-grinding" }, { photo: "spice-trays" }, { photo: "texture-garam" },
];
const PACKS = [
  { name: "rasam-powder", w: 666, h: 1067, spot: "left-[8%] h-[102%] -rotate-[8deg]" },
  { name: "chilli-powder", w: 586, h: 1002, spot: "right-[8%] h-[102%] rotate-[8deg]" },
  { name: "sambar-powder", w: 795, h: 1193, spot: "left-1/2 h-[122%] -translate-x-1/2" },
];

/**
 * Six steps joined by a trail of powder that ends at the finished packs. Large screens travel along it by scrolling
 * down; phones swipe. Every size hangs off --s, the width of one step, so the trail always meets the photographs.
 */
export function ProcessJourney({ lang, heading }: { lang: Lang; heading: ReactNode }) {
  const t = pick(lang);
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  useEffect(() => {
    let mm: { revert(): void } | undefined, gone = false;
    loadGsap().then(({ gsap }) => {
      if (gone || !root.current) return;
      const media = (mm = gsap.matchMedia());
      media.add(WIDE_MOTION, () => {
        const el = track.current!, q = gsap.utils.selector(el);
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true } })
          .to(el, { x: () => window.innerWidth - el.scrollWidth, duration: 1 }, 0)
          // The powder is a little way along when the section arrives, and reaches the packs just before it leaves.
          .fromTo(q("[data-trail]"), { clipPath: "inset(0% 72% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.86 }, 0);
        q("[data-step]").forEach((step, i) => {
          const meets = ((i / 5 - 0.28) / 0.72) * 0.86;
          if (meets <= 0) return;
          const at = Math.max(0, meets - 0.1);
          tl.fromTo(step.querySelector("[data-shot]"), { scale: 0.72 }, { scale: 1, duration: 0.14, ease: "power2.out" }, at)
            .fromTo(step.querySelector("[data-words]"), { opacity: 0.25, y: 18 }, { opacity: 1, y: 0, duration: 0.12, ease: "power2.out" }, at + 0.03);
        });
      });
    });
    return () => { gone = true; mm?.revert(); };
  }, []);
  return (
    <section ref={root} id="process" className="relative lg:motion-safe:h-[300svh]">
      <div className="flex flex-col justify-center gap-12 overflow-hidden py-20 lg:min-h-[36rem] lg:gap-[clamp(0.75rem,11svh-3rem,5.5rem)] lg:py-0 lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-svh lg:motion-safe:pt-16 lg:motion-reduce:py-24">
        <div className="wrap">{heading}</div>
        <ol ref={track} tabIndex={0} aria-label={t("Manufacturing steps", "தயாரிப்புப் படிகள்")} style={{ "--s": "clamp(17.5rem, min(31vw, 52svh), 30rem)" } as CSSProperties}
          className="no-bar relative flex pt-10 max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto max-lg:scroll-px-5 max-lg:px-5 lg:w-max lg:px-[max(3.5rem,calc(50vw-46rem))] lg:motion-reduce:w-auto lg:motion-reduce:overflow-x-auto">
          {processSteps.map((s, i) => (
            <li key={s.title.en} data-step className={`relative w-(--s) shrink-0 snap-start ${i % 2 ? "pt-[calc(var(--s)*0.172)]" : ""}`}>
              {i === 0 && (
                <div aria-hidden data-trail className="pointer-events-none absolute left-[37%] top-0 h-[calc(var(--s)*0.602)] w-[calc(var(--s)*5)]">
                  <Image src="/images/spices/trail.webp" alt="" fill sizes="(min-width: 1024px) 155vw, 1400px" className="max-w-none object-fill" />
                </div>
              )}
              <div data-shot className="relative z-[1] h-[calc(var(--s)*0.43)] w-[74%]">
                {SHOTS[i] ? (
                  <div className="bean-mask group relative size-full overflow-hidden bg-sand">
                    <Image src={photo(SHOTS[i].photo)} alt="" fill sizes="(min-width: 1024px) 24vw, 60vw" className="object-cover transition-transform duration-[1.2s] ease-(--ease-out-soft) group-hover:scale-110" />
                  </div>
                ) : (
                  <>
                    <div className="bean-mask absolute inset-0 bg-turmeric" />
                    {PACKS.map((p) => <Image key={p.name} src={pack(p.name)} alt="" width={p.w} height={p.h} sizes="12rem" className={`absolute bottom-[6%] w-auto max-w-none drop-shadow-[0_10px_12px_rgb(29_18_12/0.28)] ${p.spot}`} />)}
                  </>
                )}
              </div>
              <div data-words className="relative z-[1] mt-7 grid w-[84%] grid-cols-[auto_1fr] gap-x-4">
                <span aria-hidden className="serif text-[2.1rem] leading-none text-chilli">{i + 1}</span>
                <div>
                  <h3 className="type-3 pt-1">{s.title[lang]}</h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed text-bark-soft">{s.text[lang]}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
