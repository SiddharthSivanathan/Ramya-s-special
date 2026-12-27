"use client";

import Image from "next/image";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/** Split screen: photographs hold still and dissolve while the story moves past them. */
export function Scrolly({ photos, children }: { photos: { src: string; alt: string; at?: string }[]; children: ReactNode }) {
  const [on, setOn] = useState(0);
  const text = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.i))), { rootMargin: "-55% 0px -44% 0px" });
    for (const el of text.current!.children) io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="lg:grid lg:grid-cols-2">
      <div className="stack sticky top-0 z-10 h-[44svh] overflow-hidden bg-bark lg:h-svh">
        {photos.map((p, i) => <div key={p.src} data-on={i === on}><Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: p.at }} /></div>)}
      </div>
      <div ref={text}>{Children.map(children, (c, i) => <div data-i={i} className="flex min-h-[56svh] flex-col justify-center px-5 py-16 lg:min-h-svh lg:px-[6vw]">{c}</div>)}</div>
    </div>
  );
}
