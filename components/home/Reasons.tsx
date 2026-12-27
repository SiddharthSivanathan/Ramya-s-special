"use client";

import { HandHeart, PackageCheck, ShieldCheck, Wheat } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { pack, photo } from "@/lib/asset";
import { pick, type Lang } from "@/lib/i18n";
import { loadGsap, MOTION_OK } from "@/lib/motion";

/** Loose spices around the foot of the pack, each drifting by its own amount (in px) as the page scrolls. */
const SPICES = [
  { file: "chillies", w: 386, h: 312, drift: -46, spot: "left-[1%] bottom-[3%] w-[27%]" },
  { file: "bay-leaves", w: 447, h: 369, drift: -64, spot: "right-[1%] bottom-[-3%] w-[27%]" },
  { file: "cinnamon", w: 398, h: 196, drift: 40, spot: "right-[7%] top-[6%] w-[22%]" },
  { file: "cardamom", w: 114, h: 89, drift: 58, spot: "left-[15%] top-[7%] w-[9%]" },
];

/** Four reasons pointing at the pack. Choosing one changes the pack and the spice it stands on. */
export function Reasons({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [on, setOn] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const items = [
    { icon: Wheat, ground: "texture-coriander", pack: { name: "sambar-powder", w: 795, h: 1193 }, title: t("Carefully Selected Ingredients", "கவனமாகத் தேர்ந்தெடுத்த பொருட்கள்"), text: t("Whole spices are chosen for colour and aroma before anything is ground.", "அரைப்பதற்கு முன், நிறமும் மணமும் பார்த்து முழு மசாலாப் பொருட்கள் தேர்வு செய்யப்படுகின்றன.") },
    { icon: HandHeart, ground: "texture-pepper", pack: { name: "rasam-powder", w: 666, h: 1067 }, title: t("Authentic Traditional Flavours", "உண்மையான பாரம்பரியச் சுவை"), text: t("Blends follow the dishes they are named after, so sambar tastes like sambar.", "சாம்பார் சாம்பாராகவே சுவைக்க, அந்தந்த உணவுக்கேற்பக் கலக்கப்படுகின்றன.") },
    { icon: ShieldCheck, ground: "texture-turmeric", pack: { name: "turmeric-powder", w: 512, h: 926 }, title: t("Quality-Focused Processing", "தரத்தை மையமாகக் கொண்ட தயாரிப்பு"), text: t("Cleaning, grinding, blending and inspection are treated as separate steps.", "சுத்தம் செய்தல், அரைத்தல், கலத்தல், பரிசோதனை ஒவ்வொன்றும் தனிப் படியாகச் செய்யப்படுகின்றன.") },
    { icon: PackageCheck, ground: "texture-garam", pack: { name: "garam-masala", w: 472, h: 866 }, title: t("Hygienic Packaging", "சுகாதாரமான பொதி"), text: t("Zip pouches and cartons that are easy to open, close and keep on the shelf.", "எளிதில் திறந்து மூடி, அலமாரியில் வைக்கக்கூடிய ஜிப் பைகளும் அட்டைப்பெட்டிகளும்.") },
  ];
  useEffect(() => {
    let mm: { revert(): void } | undefined, gone = false;
    loadGsap().then(({ gsap }) => {
      if (gone || !stage.current) return;
      const media = (mm = gsap.matchMedia());
      media.add(MOTION_OK, () => {
        const q = gsap.utils.selector(stage.current), scrollTrigger = { trigger: stage.current, start: "top bottom", end: "bottom top", scrub: 0.6 };
        q("[data-drift]").forEach((el, i) => gsap.fromTo(el, { y: -SPICES[i].drift, rotation: i % 2 ? 7 : -7 }, { y: SPICES[i].drift, rotation: i % 2 ? -7 : 7, ease: "none", scrollTrigger }));
        gsap.fromTo(q("[data-ground]"), { scale: 0.8 }, { scale: 1, ease: "power1.out", scrollTrigger: { trigger: stage.current, start: "top 95%", end: "center 60%", scrub: 0.6 } });
        gsap.fromTo(q("[data-packs]"), { yPercent: 14 }, { yPercent: 0, ease: "power1.out", scrollTrigger: { trigger: stage.current, start: "top 95%", end: "center 60%", scrub: 0.6 } });
      });
    });
    return () => { gone = true; mm?.revert(); };
  }, []);
  const spot = ["lg:col-start-1 lg:row-start-1", "lg:col-start-3 lg:row-start-1", "lg:col-start-1 lg:row-start-2", "lg:col-start-3 lg:row-start-2"];
  return (
    <div className="grid items-center gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1fr_minmax(0,1.9fr)_1fr] lg:gap-x-6 lg:gap-y-6">
      <div ref={stage} aria-hidden className="relative mx-auto aspect-[1.24] w-full max-w-[44rem] sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div data-ground className="absolute inset-x-[4%] top-[17%] aspect-[1.75]">
          <div className="bean-mask stack relative size-full overflow-hidden bg-sand">
            {items.map((x, i) => <div key={x.ground} data-on={i === on}><Image src={photo(x.ground)} alt="" fill sizes="(min-width: 1024px) 44vw, 92vw" className="object-cover" /></div>)}
          </div>
        </div>
        {SPICES.map((x) => <Image key={x.file} data-drift src={`/images/spices/${x.file}.webp`} alt="" width={x.w} height={x.h} sizes="(min-width: 1024px) 12vw, 26vw" className={`absolute z-[1] h-auto ${x.spot}`} />)}
        <div data-packs className="absolute inset-0 z-[2]">
          {items.map((x, i) => (
            <Image key={x.pack.name} src={pack(x.pack.name)} alt="" width={x.pack.w} height={x.pack.h} sizes="(min-width: 1024px) 24vw, 50vw"
              className={`absolute bottom-[4%] left-1/2 h-[90%] w-auto max-w-none -translate-x-1/2 drop-shadow-[0_22px_22px_rgb(29_18_12/0.35)] transition-[opacity,scale,translate] duration-700 ease-(--ease-out-soft) ${i === on ? "" : "translate-y-6 scale-95 opacity-0"}`} />
          ))}
        </div>
      </div>
      {items.map(({ icon: Icon, title, text }, i) => {
        const left = i % 2 === 0, active = i === on;
        return (
          <div key={title} onPointerEnter={() => setOn(i)} className={`relative self-start max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:gap-x-5 lg:self-center ${left ? "lg:text-right" : ""} ${spot[i]}`}>
            {/* A fine line runs from the chosen reason to the pack. */}
            <span aria-hidden className={`absolute top-7 z-[3] hidden h-px w-[clamp(3rem,6vw,6.5rem)] bg-chilli transition-transform duration-700 ease-(--ease-out-soft) lg:block ${left ? "left-full ml-3 origin-left" : "right-full mr-3 origin-right"} ${active ? "" : "scale-x-0"}`}>
              <span className={`absolute -top-[3px] size-[7px] rounded-full bg-chilli ${left ? "right-0" : "left-0"}`} />
            </span>
            <span className={`grid size-14 max-sm:row-span-2 place-items-center rounded-full border transition-colors duration-500 ${left ? "lg:ml-auto" : ""} ${active ? "border-chilli bg-chilli text-cream" : "border-bark/25 text-bark-soft"}`}>
              <Icon className="size-6" strokeWidth={1.4} aria-hidden />
            </span>
            <h3 className="type-3 max-sm:pt-1 sm:mt-5">
              <button type="button" aria-pressed={active} onFocus={() => setOn(i)} onClick={() => setOn(i)} className={`font-[inherit] tracking-[inherit] after:absolute after:inset-0 ${left ? "text-left lg:text-right" : "text-left"}`}>{title}</button>
            </h3>
            <p className={`mt-2.5 max-w-[32ch] max-sm:col-start-2 text-[0.97rem] leading-relaxed text-bark-soft ${left ? "lg:ml-auto" : ""}`}>{text}</p>
          </div>
        );
      })}
    </div>
  );
}
