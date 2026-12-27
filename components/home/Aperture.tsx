"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { LOGO_BEAN } from "@/lib/logo-paths";
import { loadGsap, MOTION_OK } from "@/lib/motion";

const scaled = (k: number) => `translate(1330 690) scale(${k}) translate(-1330 -690)`;
const OPEN = 11;

type Spot = [x: number, y: number, turn: number];
/**
 * Spices lying around the bean. Positions are fractions of half the screen, measured from its centre: where each one
 * starts, and where it comes to rest around the full-size words. Spices without a `narrow` pair stay off phones and tablets.
 */
const SPICES: { file: string; w: number; h: number; size: string; wide: [Spot, Spot]; narrow?: [Spot, Spot] }[] = [
  { file: "chillies", w: 392, h: 312, size: "w-[31vw] md:w-[min(14vw,15rem)]", wide: [[-0.5, -0.5, 4], [-0.82, -0.5, -20]], narrow: [[-0.52, -0.37, 4], [-0.62, -0.62, -16]] },
  { file: "cinnamon", w: 398, h: 196, size: "w-[31vw] md:w-[min(14vw,15rem)]", wide: [[0.27, -0.6, -4], [0.8, -0.56, 16]], narrow: [[0.45, -0.38, -4], [0.6, -0.64, 14]] },
  { file: "turmeric", w: 237, h: 223, size: "w-[21vw] md:w-[min(9vw,10rem)]", wide: [[-0.6, 0.16, 0], [-0.86, 0.16, -30]], narrow: [[-0.55, 0.35, 0], [-0.66, 0.7, -24]] },
  { file: "bay-leaves", w: 447, h: 369, size: "w-[32vw] md:w-[min(14vw,15rem)]", wide: [[0.44, 0.54, 0], [0.76, 0.6, -18]], narrow: [[0.4, 0.38, 0], [0.12, 0.74, -14]] },
  { file: "coriander", w: 341, h: 397, size: "md:w-[min(11vw,12rem)]", wide: [[-0.24, 0.68, 0], [-0.69, 0.7, 24]] },
  { file: "chilli-powder", w: 333, h: 235, size: "md:w-[min(11vw,12rem)]", wide: [[0.62, 0.02, 0], [0.88, 0.04, 20]] },
  { file: "cardamom", w: 114, h: 89, size: "md:w-[min(5vw,5rem)]", wide: [[-0.1, -0.6, 0], [-0.44, -0.72, -40]] },
];

/**
 * The bean from the logo holds its children. Both start small and grow with the scroll until the bean has passed the
 * edges of the screen, while the spices around it part to the sides. Without motion the children simply appear at full size.
 */
export function Aperture({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    let mm: { revert(): void } | undefined, gone = false;
    loadGsap().then(({ gsap }) => {
      if (gone || !root.current) return;
      const q = gsap.utils.selector(root.current);
      const media = (mm = gsap.matchMedia());
      media.add({ wide: `${MOTION_OK} and (min-width: 768px)`, narrow: `${MOTION_OK} and (max-width: 767.98px)`, roomy: "(min-width: 1200px)" }, (ctx) => {
        const { wide, roomy } = ctx.conditions as { wide: boolean; roomy: boolean };
        const block = q(".ap-block")[0] as HTMLElement, title = q("[data-ap-title]")[0] as HTMLElement;
        const from = wide ? 0.42 : 0.6, together = wide ? 1 / from : 1.8;
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top 20%", end: "bottom bottom", scrub: 0.4, invalidateOnRefresh: true } })
          // First the bean and its words grow as one, then the bean opens past the edges of the screen.
          .fromTo(q(".ap-bean"), { attr: { transform: scaled(1) } }, { attr: { transform: scaled(together) }, duration: 0.55 }, 0)
          .fromTo(block, { scale: from }, { scale: 1, duration: 0.55 }, 0)
          .to(q(".ap-bean"), { attr: { transform: scaled(OPEN) }, duration: 0.3, ease: "power1.in" }, 0.55)
          .to(q(".ap-bean"), { fill: "#f7f0e3", duration: 0.1 }, 0.78);
        q("[data-spice]").forEach((el, i) => {
          const path = SPICES[i][roomy ? "wide" : "narrow"];
          if (!path) return;
          const at = ([x, y, turn]: Spot) => ({ x: () => (x * window.innerWidth) / 2, y: () => (y * window.innerHeight) / 2, rotation: turn });
          gsap.set(el, { xPercent: -50, yPercent: -50, visibility: "visible" });
          tl.fromTo(el, { ...at(path[0]), scale: 0.86 }, { ...at(path[1]), scale: 1.12, duration: 0.72, ease: "sine.inOut" }, 0);
        });
        // On a phone the paragraph is too tall for the small bean, so the title starts alone at its centre.
        if (!wide) tl.fromTo(block, { y: () => ((block.offsetHeight - title.offsetHeight) / 2) * from }, { y: 0, duration: 0.2 }, 0.5)
          .fromTo(q("[data-ap-copy]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.14 }, 0.68);
        tl.to({}, { duration: 0.12 });
      });
    });
    return () => { gone = true; mm?.revert(); };
  }, []);
  return (
    <section ref={root} aria-labelledby="welcome" className="relative motion-safe:h-[210svh]">
      <div className="grid place-items-center overflow-hidden pt-16 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:min-h-[34rem] motion-reduce:py-16">
        <div className="relative grid w-full place-items-center">
          {/* The spices sit above the bean and below the words. */}
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-[1]">
            {SPICES.map((x) => <Image key={x.file} data-spice src={`/images/spices/${x.file}.webp`} alt="" width={x.w} height={x.h} sizes="(min-width: 768px) 15rem, 34vw" className={`invisible absolute h-auto max-w-none ${x.size} ${x.narrow ? "" : "max-[1199.98px]:hidden"}`} />)}
          </div>
          <svg viewBox="0 0 2660 1380" aria-hidden className="absolute left-1/2 top-1/2 w-[88vw] -translate-x-1/2 -translate-y-1/2 overflow-visible motion-reduce:hidden md:w-[min(46vw,46rem)]">
            <path className="ap-bean" transform={scaled(OPEN)} d={`${LOGO_BEAN} Z`} fill="#fffaf1" stroke="#e35f27" strokeWidth="56" strokeLinejoin="round" />
          </svg>
          <div className="ap-block relative z-10 w-[min(100%-2.5rem,44rem)]">{children}</div>
        </div>
      </div>
    </section>
  );
}
