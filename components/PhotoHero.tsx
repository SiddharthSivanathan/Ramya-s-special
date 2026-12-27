import Image from "next/image";
import type { ReactNode } from "react";

/** Opening photograph for the company pages. The title sits low and large, straight on the image. */
export function PhotoHero({ src, title, children, position = "50% 50%" }: { src: string; title: string; children?: ReactNode; position?: string }) {
  return (
    <header className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-bark text-cream">
      <div data-drift className="absolute inset-0 -z-10"><Image src={src} alt="" fill preload sizes="100vw" className="object-cover" style={{ objectPosition: position }} /></div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(29_18_12/0.92)_0%,rgb(29_18_12/0.25)_60%,rgb(29_18_12/0.5)_100%)]" />
      <div className="wrap grid items-end gap-x-16 gap-y-7 pb-12 pt-40 lg:grid-cols-[2.2fr_1fr] lg:pb-16"><h1 className="type-display enter max-w-[10em]">{title}</h1><div className="lede enter pb-2 text-cream/90" style={{ "--d": "160ms" } as React.CSSProperties}>{children}</div></div>
    </header>
  );
}
