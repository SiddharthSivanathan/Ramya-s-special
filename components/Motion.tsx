"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { loadGsap, MOTION_OK } from "@/lib/motion";

/**
 * Site-wide scroll motion, driven by attributes so pages stay server components:
 *   data-lines    headline rises line by line
 *   data-unveil   photograph opens from its lower edge
 *   data-drift    photograph moves slower than the page
 *   data-magnetic button leans towards the pointer
 *   data-cursor   label that follows the pointer over large links
 * Anything already on screen when this starts is left alone, so nothing flashes.
 */
export function Motion() {
  const path = usePathname();
  const bar = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let stop = () => {};
    let gone = false;
    (async () => {
      const { gsap, ScrollTrigger } = await loadGsap();
      const { SplitText } = await import("gsap/SplitText");
      await document.fonts.ready;
      if (gone) return;
      gsap.registerPlugin(SplitText);
      const mm = gsap.matchMedia();
      gsap.set(bar.current, { scaleX: 0 });
      const progress = gsap.to(bar.current, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      mm.add(MOTION_OK, () => {
        const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;
        const latin = document.documentElement.lang !== "ta";
        gsap.utils.toArray<HTMLElement>("[data-lines]").filter(below).forEach((el) => {
          const scrollTrigger = { trigger: el, start: "top 86%", once: true };
          if (!latin) return void gsap.from(el, { y: 34, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger });
          const split = SplitText.create(el, { type: "lines", mask: "lines" });
          // Room below each line, so the mask never cuts the tails off letters such as y and p.
          split.masks.forEach((m) => Object.assign((m as HTMLElement).style, { paddingBottom: "0.22em", marginBottom: "-0.22em" }));
          gsap.from(split.lines, { yPercent: 110, duration: 1.15, stagger: 0.09, ease: "power4.out", scrollTrigger, onComplete: () => split.revert() });
        });
        gsap.utils.toArray<HTMLElement>("[data-unveil]").filter(below).forEach((el) => {
          gsap.from(el, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 82%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
          const img = el.querySelector(":scope > img");
          if (img) gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });

      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const label = tip.current!;
        const x = gsap.quickTo(label, "x", { duration: 0.35, ease: "power3" });
        const y = gsap.quickTo(label, "y", { duration: 0.35, ease: "power3" });
        let pulled: HTMLElement | null = null;
        const release = () => { if (pulled) gsap.to(pulled, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" }); pulled = null; };
        const move = (e: PointerEvent) => {
          const at = e.target as Element;
          const text = at.closest?.<HTMLElement>("[data-cursor]")?.dataset.cursor;
          if (text) label.textContent = text;
          label.dataset.on = String(!!text);
          x(e.clientX); y(e.clientY);
          const btn = at.closest?.<HTMLElement>("[data-magnetic]") ?? null;
          if (btn !== pulled) release();
          if (!btn) return;
          pulled = btn;
          const b = btn.getBoundingClientRect();
          gsap.to(btn, { x: (e.clientX - b.left - b.width / 2) * 0.18, y: (e.clientY - b.top - b.height / 2) * 0.3, duration: 0.4, ease: "power3.out" });
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => { window.removeEventListener("pointermove", move); label.dataset.on = "false"; };
      });

      // Images and filters change page height, so keep trigger positions honest.
      let first = true, wait = 0;
      const sizes = new ResizeObserver(() => { if (first) return void (first = false); clearTimeout(wait); wait = window.setTimeout(() => ScrollTrigger.refresh(), 200); });
      sizes.observe(document.body);
      stop = () => { clearTimeout(wait); sizes.disconnect(); progress.scrollTrigger?.kill(); progress.kill(); mm.revert(); };
    })();
    return () => { gone = true; stop(); };
  }, [path]);

  return (
    <>
      <span ref={bar} aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-bean" />
      <span ref={tip} data-on="false" aria-hidden className="label pointer-events-none fixed left-0 top-0 z-[55] ml-4 mt-4 rounded-full bg-cream px-4 py-2 text-bark opacity-0 transition-opacity duration-200 data-[on=true]:opacity-100" />
    </>
  );
}
