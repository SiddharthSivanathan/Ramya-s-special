import Image from "next/image";
import type { ReactNode } from "react";
import { pick, type Lang } from "@/lib/i18n";
import { LOGO_BEAN, LOGO_VIEWBOX, LOGO_WORDMARK } from "@/lib/logo-paths";
import { site } from "@/lib/site";
import { SOCIAL_PATHS } from "@/lib/social-paths";

type LogoProps = { className?: string; variant?: "primary" | "outline" | "mono"; title?: string };

export function Logo({ className, variant = "primary", title = "Ramya's Special" }: LogoProps) {
  const bean =
    variant === "outline"
      ? { fill: "none", stroke: "currentColor", strokeWidth: 26 }
      : { fill: variant === "mono" ? "currentColor" : "#E35F27" };
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label={title}>
      <path d={LOGO_BEAN} {...bean} />
      <path d={LOGO_WORDMARK} fillRule="evenodd" fill={variant === "outline" ? "currentColor" : variant === "mono" ? "var(--logo-knockout, #fff)" : "#fff"} />
    </svg>
  );
}

/** A full-width pause between two chapters: nothing but the spice itself. */
export function Texture({ src, className = "h-[38svh] lg:h-[62svh]" }: { src: string; className?: string }) {
  return <div data-drift aria-hidden className={`relative overflow-hidden ${className}`}><Image src={src} alt="" fill sizes="100vw" className="object-cover" /></div>;
}

/** The wave printed across every pack. Closes the homepage hero. */
export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none block h-[clamp(2.5rem,9vw,8rem)] w-full ${className}`}>
      <path fill="currentColor" d="M0 96C190 112 420 98 640 56C850 16 1040-6 1200 14C1310 28 1390 66 1440 104V131H0Z" />
    </svg>
  );
}

export function SocialIcon({ name, className = "size-5" }: { name: keyof typeof SOCIAL_PATHS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={SOCIAL_PATHS[name]} />
    </svg>
  );
}

const socialNames = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube" } as const;

/** Profiles without a URL are shown dimmed and are not links. */
export function Socials({ lang, className = "" }: { lang: Lang; className?: string }) {
  const t = pick(lang);
  return (
    <ul className={`flex gap-2 ${className}`}>
      {(Object.keys(socialNames) as (keyof typeof socialNames)[]).map((key) => {
        const url = site.socials[key];
        const box = "grid size-11 place-items-center rounded-full border border-current/30";
        return (
          <li key={key}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={socialNames[key]} className={`${box} transition-colors hover:bg-bean hover:text-white`}>
                <SocialIcon name={key} />
              </a>
            ) : (
              <span className={`${box} opacity-55`} role="img" title={t("Link to be added", "இணைப்பு சேர்க்கப்படும்")}
                aria-label={`${socialNames[key]}: ${t("link to be added", "இணைப்பு சேர்க்கப்படும்")}`}>
                <SocialIcon name={key} />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** A clearly labelled gap for information only the company can supply. */
export function Pending({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`label inline-block border border-dashed border-current/50 px-3 py-1.5 opacity-85 ${className}`}>
      {children}
    </span>
  );
}

export function Photo({ src, alt, sizes, className = "", imgClass = "", priority = false, unveil = false, drift = false }: {
  src: string; alt: string; sizes: string; className?: string; imgClass?: string; priority?: boolean; unveil?: boolean; drift?: boolean;
}) {
  return (
    <div data-unveil={unveil || undefined} data-drift={drift || undefined} className={`relative overflow-hidden bg-sand ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className={`object-cover ${imgClass}`} />
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
