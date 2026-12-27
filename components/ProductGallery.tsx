"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";
import type { Product } from "@/data/products";
import { pack, photo } from "@/lib/asset";
import { pick, type Lang } from "@/lib/i18n";
import { spiceOf } from "@/lib/spice";

/** Main image with pointer zoom, plus pack formats and photographs. */
export function ProductGallery({ product: p, lang }: { product: Product; lang: Lang }) {
  const t = pick(lang);
  const shots = [
    ...(p.pack ? [{ src: pack(p.pack), kind: "pack" as const, label: t("Pouch", "பை") }] : []),
    ...(p.box ? [{ src: pack(p.box), kind: "photo" as const, label: t("Carton", "அட்டைப்பெட்டி") }] : []),
    ...p.photos.map((x, i) => ({ src: photo(x), kind: "photo" as const, label: t(`Photograph ${i + 1}`, `புகைப்படம் ${i + 1}`) })),
  ];
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [at, setAt] = useState("50% 50%");
  const shot = shots[i];
  const track = (e: PointerEvent) => {
    const b = e.currentTarget.getBoundingClientRect();
    setAt(`${((e.clientX - b.left) / b.width) * 100}% ${((e.clientY - b.top) / b.height) * 100}%`);
  };
  return (
    <div className="px-2.5 pt-2.5 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:pb-4 lg:pl-4 lg:pr-0 lg:pt-24">
      <button type="button" aria-pressed={zoom} aria-label={t(`Zoom ${p.name.en}, ${shot.label}`, `${p.name.ta}, ${shot.label}: பெரிதாக்கு`)}
        onClick={(e) => { if (e.detail === 0) setAt("50% 40%"); setZoom((z) => !z); }} onPointerMove={track} onPointerLeave={() => setZoom(false)}
        className={`relative block aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-sand lg:aspect-auto lg:rounded-[2.5rem] lg:min-h-0 lg:flex-1 ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}>
        {shot.kind === "pack" && <span className="bean-mask absolute inset-x-[5%] bottom-[14%] block aspect-[2/1] overflow-hidden"><Image src={photo(spiceOf(p))} alt="" fill preload sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" /></span>}
        <span key={shot.src} className="page-in absolute inset-0">
          <span className="absolute inset-0 transition-transform duration-500 ease-out-soft" style={{ transformOrigin: at, transform: zoom ? "scale(2)" : "none" }}>
            {shot.kind === "pack" ? (
              <Image src={shot.src} alt={`${p.name[lang]}, ${shot.label}`} width={795} height={1193} preload sizes="(min-width: 1024px) 40vw, 80vw" className="absolute inset-x-0 bottom-[8%] mx-auto h-[82%] w-auto drop-shadow-[0_24px_26px_rgb(29_18_12/0.38)]" />
            ) : (
              <Image src={shot.src} alt={`${p.name[lang]}, ${shot.label}`} fill preload={i === 0} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            )}
          </span>
        </span>
      </button>
      <ul className="flex gap-2 pt-2.5">
        {shots.map((s, n) => (
          <li key={s.src} className="flex-1">
            <button type="button" aria-pressed={n === i} aria-label={s.label} onClick={() => { setI(n); setZoom(false); }}
              className="relative block h-20 w-full overflow-hidden rounded-xl border-2 border-transparent bg-sand opacity-75 transition hover:opacity-100 aria-pressed:border-chilli aria-pressed:opacity-100">
              {s.kind === "pack" ? <Image src={s.src} alt="" width={80} height={120} sizes="80px" className="mx-auto h-20 w-auto object-contain" /> : <Image src={s.src} alt="" fill sizes="80px" className="object-cover" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
