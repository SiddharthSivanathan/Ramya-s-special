"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { categories, type CategoryId } from "@/data/products";
import { pack } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";

type Extra = { src: string; w: number; h: number; /** Width, as a share of the dish. */ size: number; /** Resting place from the dish's centre, in dish widths. */ x: number; y: number; turn: number };
const packed = (name: string, w: number, h: number, size: number, x: number, turn: number): Extra => ({ src: pack(name), w, h, size, x, y: 0.02, turn });
const spice = (name: string, w: number, h: number, size: number, x: number, y: number, turn: number): Extra => ({ src: `/images/spices/${name}.webp`, w, h, size, x, y, turn });

/** One scene per category: its colour, its dish, and what flies in around it. Packs appear only where a real pack shot exists. */
const SCENES: Record<CategoryId, { ground: string; dark?: boolean; dish: string; extras: Extra[] }> = {
  traditional: { ground: "#e6a62b", dark: true, dish: "sambar", extras: [packed("sambar-powder", 795, 1193, 0.46, 0.62, 7), packed("rasam-powder", 666, 1067, 0.42, -0.62, -7)] },
  "non-veg": { ground: "#8e1d12", dish: "fish-curry", extras: [spice("chillies", 386, 312, 0.4, -0.68, -0.08, -14), spice("bay-leaves", 447, 369, 0.4, 0.68, 0.02, 10), spice("cinnamon", 398, 196, 0.3, 0.6, -0.36, 12)] },
  blended: { ground: "#5a2c14", dish: "masala-box", extras: [packed("garam-masala", 472, 866, 0.4, 0.63, 7), spice("cinnamon", 398, 196, 0.36, -0.66, 0.02, -18), spice("cardamom", 114, 89, 0.13, -0.6, -0.28, 0)] },
  pure: { ground: "#b5431a", dish: "turmeric", extras: [packed("chilli-powder", 586, 1002, 0.42, 0.62, 7), packed("turmeric-powder", 512, 926, 0.41, -0.62, -7)] },
  mixes: { ground: "#3d5226", dish: "idli", extras: [spice("coriander", 341, 397, 0.34, -0.68, 0, 0), spice("chillies", 386, 312, 0.36, 0.68, 0, 12)] },
};
const TURN = 40, LAST = categories.length - 1;
const EASE = "ease-(--ease-stage) motion-reduce:transition-none";

/**
 * The range as a stage. Scrolling turns a great wheel of dishes; each one that reaches the top floods the stage with
 * its colour and brings its packs with it. Sizes hang off --d, the width of a dish; --r is the radius of the wheel.
 */
export function CategoryIndex({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const root = useRef<HTMLElement>(null);
  const [{ on, was }, setScene] = useState({ on: 0, was: 0 });
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const el = root.current;
      if (!el) return;
      const p = -el.getBoundingClientRect().top / (el.offsetHeight - window.innerHeight);
      const next = Math.min(LAST, Math.max(0, Math.floor(p * categories.length)));
      setScene((s) => (s.on === next ? s : { on: next, was: s.on }));
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, []);
  const go = (i: number) => {
    const el = root.current!;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / categories.length) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };
  const dark = SCENES[categories[on].id].dark;
  // One spare dish at each end, so the wheel never shows a gap.
  const wheel = [LAST, ...categories.keys(), 0].map((c, k) => ({ c, slot: k - 1 }));
  return (
    <section id="range" ref={root} aria-label={t("Product categories", "தயாரிப்பு வகைகள்")} className="relative h-[360svh]"
      style={{ "--ease-stage": "cubic-bezier(0.65,0,0.18,1)" } as CSSProperties}>
      <div className="sticky top-0 h-svh min-h-[34rem] px-2.5 pb-2.5 pt-[4.6rem] lg:px-4 lg:pb-4 lg:pt-20">
        <div className={`relative isolate size-full overflow-hidden rounded-[1.75rem] transition-colors duration-700 [--d:min(94vw,48svh)] [--drop:0.1] [--sit:0.58] [--spread:0.52] sm:[--drop:0] sm:[--spread:0.85] lg:[--sit:0.37] lg:[--spread:1] [--r:calc(var(--d)*1.7)] lg:rounded-[2.5rem] lg:[--d:min(46vw,63svh)] lg:[--r:max(62vw,calc(var(--d)*1.5))] ${dark ? "text-bark" : "text-cream"}`}>
          {categories.map((c, i) => (
            <div key={c.id} aria-hidden className={`absolute inset-0 ${i === on ? "stage-flood -z-10" : i === was ? "-z-20" : "invisible -z-30"}`}
              style={{ background: `radial-gradient(circle at 50% 74%, rgb(255 236 196 / 0.34), transparent 46%), ${SCENES[c.id].ground}` }} />
          ))}

          <div className="relative z-10">
            {categories.map((c, i) => {
              const active = i === on;
              return (
                <div key={c.id} inert={!active} className={`absolute inset-x-0 top-0 px-5 pt-[clamp(1.5rem,5svh,3.25rem)] text-center ${active ? "" : "pointer-events-none"}`}>
                  <h2 className="mx-auto text-[clamp(2.5rem,1.2rem+4.6vw,5.9rem)] leading-[0.95] max-lg:max-w-[8em] [&:lang(ta)]:text-[clamp(1.6rem,0.9rem+2.5vw,3.5rem)] [&:lang(ta)]:leading-[1.35] max-lg:[&:lang(ta)]:max-w-[11em]">
                    {c.name[lang].split(" ").map((word, w) => (
                      <span key={w} className="inline-block overflow-hidden pb-[0.18em] align-top [margin-bottom:-0.18em]">
                        <span className={`inline-block transition-transform ${EASE} ${active ? "duration-900" : i < on ? "-translate-y-[125%] duration-500" : "translate-y-[125%] duration-500"}`} style={{ transitionDelay: active ? `${260 + w * 80}ms` : "0ms" }}>{word}&nbsp;</span>
                      </span>
                    ))}
                  </h2>
                  <div className={`transition-[opacity,translate] ${EASE} ${active ? "delay-500 duration-700" : "translate-y-4 opacity-0 duration-300"}`}>
                    <p className="mx-auto mt-3 max-w-[46ch] text-[0.97rem] lg:max-w-[80ch] leading-relaxed lg:text-[1.05rem]">{c.text[lang]}</p>
                    <Link href={`${href(lang, "/products")}?category=${c.id}`} className={`label group mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-6 font-semibold transition-colors duration-300 ${SCENES[c.id].dark ? "bg-bark text-cream hover:bg-chilli" : "bg-cream text-bark hover:bg-turmeric"}`}>
                      {t("Explore Products", "தயாரிப்புகளைக் காண")}<ArrowRight className="size-4.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div aria-hidden className="pointer-events-none absolute left-1/2 top-[calc(100%-var(--d)*var(--sit))]">
            <div className={`absolute origin-[0_var(--r)] transition-transform duration-[1300ms] ${EASE}`} style={{ transform: `rotate(${-on * TURN}deg)` }}>
              {wheel.map(({ c, slot }) => (
                <div key={slot} className="absolute -left-[calc(var(--d)/2)] -top-[calc(var(--d)/2)] size-(--d) origin-[50%_calc(50%+var(--r))]" style={{ transform: `rotate(${slot * TURN}deg)` }}>
                  <Image src={`/images/dishes/${SCENES[categories[c].id].dish}.webp`} alt="" width={1100} height={1100} sizes="(min-width: 1024px) 46vw, 94vw"
                    className={`size-full rounded-full shadow-[0_30px_60px_-10px_rgb(20_8_2/0.6)] transition-[scale] duration-[1300ms] ${EASE} ${slot === on ? "" : "scale-[0.66]"}`} />
                </div>
              ))}
            </div>
            {categories.map((c, i) => SCENES[c.id].extras.map((x, k) => {
              const active = i === on;
              return (
                <Image key={x.src + c.id} src={x.src} alt="" width={x.w} height={x.h} sizes="(min-width: 1024px) 22vw, 44vw"
                  className={`absolute left-0 top-0 h-auto max-w-none drop-shadow-[0_18px_18px_rgb(20_8_2/0.35)] transition-[transform,opacity] ${EASE} ${active ? "duration-[1100ms]" : "opacity-0 duration-500"}`}
                  style={{
                    width: `calc(var(--d) * ${x.size})`, transitionDelay: active ? `${420 + k * 110}ms` : "0ms",
                    transform: `translate(-50%,-50%) translate(calc(var(--d) * ${x.x} * var(--spread)), calc(var(--d) * (${active ? x.y : 0.9} + var(--drop)))) rotate(${active ? x.turn : x.turn * 5}deg)`,
                  }} />
              );
            }))}
          </div>

          <nav aria-label={t("Choose a category", "வகையைத் தேர்ந்தெடுக்கவும்")} className="absolute right-1 top-[42%] z-20 grid lg:right-4 lg:top-1/2 lg:-translate-y-1/2">
            {categories.map((c, i) => (
              <button key={c.id} type="button" aria-label={c.name[lang]} aria-current={i === on} onClick={() => go(i)} className="group grid size-9 place-items-center">
                <span className={`block w-1.5 rounded-full bg-current transition-[height,opacity] duration-500 ${i === on ? "h-7" : "h-1.5 opacity-55 group-hover:opacity-100"}`} />
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
