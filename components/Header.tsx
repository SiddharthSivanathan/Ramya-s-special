"use client";

import { ChevronDown, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories, products } from "@/data/products";
import { pack } from "@/lib/asset";
import { barePath, href, pick, type Lang } from "@/lib/i18n";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";
import { nav } from "./nav";
import { SearchDialog } from "./SearchDialog";
import { Logo, SocialIcon, Socials } from "./ui";

/** Pages where the bar starts transparent: the homepage opens on a sunlit wall, Brand on a dark photograph. */
const OVER_HERO = /^\/(brand)?$/;
export function Header({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const path = barePath(usePathname());
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const search = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const hoveredAt = useRef(0);

  // Close everything when the route changes.
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setMenu(false);
    setDrop(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu && !drop) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) toggle.current?.focus();
      setMenu(false);
      setDrop(false);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = menu ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [menu, drop]);

  const clear = OVER_HERO.test(path) && !scrolled && !menu && !drop;
  const active = (p: string) => (p === "/" ? path === "/" : path === p || path.startsWith(`${p}/`));
  const other: Lang = lang === "en" ? "ta" : "en";
  const iconBtn = "grid size-11 place-items-center rounded-full transition-colors hover:bg-current/12";
  const langLink = (
    <Link href={href(other, path)} hrefLang={other} lang={other} className="rounded-full px-3 py-2 font-semibold whitespace-nowrap transition-colors hover:bg-current/12">
      {other === "ta" ? "தமிழ்" : "English"}
    </Link>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-300 ${clear ? (path === "/" ? "text-bark" : "text-white") : "bg-cream text-bark shadow-[0_1px_0_rgb(29_18_12/0.12)]"}`}>
      <a href="#main" className="absolute left-4 top-2 z-10 -translate-y-20 rounded bg-bark px-4 py-2 text-white focus:translate-y-0">{t("Skip to content", "உள்ளடக்கத்திற்குச் செல்")}</a>
      <div className={`mx-auto flex w-[min(100%-2rem,96rem)] items-center gap-4 transition-[height] duration-300 ${scrolled ? "h-[4.25rem]" : "h-[5.25rem]"}`}>
        <Link href={href(lang, "/")} aria-label={t("Ramya's Special, home", "Ramya's Special, முகப்பு")} className="shrink-0">
          <Logo className={`w-auto transition-[height] duration-300 ${scrolled ? "h-12" : "h-[3.75rem]"}`} />
        </Link>

        <nav aria-label={t("Main", "முதன்மை")} className="ml-auto hidden nav:block">
          <ul className="flex items-center">
            {nav.map((item) => {
              const on = active(item.path);
              const products = item.path === "/products";
              return (
                <li key={item.path} className="flex items-center" 
                  onPointerEnter={(e) => { if (e.pointerType === "mouse") { hoveredAt.current = e.timeStamp; setDrop(products); } }}
                  onPointerLeave={(e) => { if (e.pointerType === "mouse") setDrop(false); }}>
                  <Link href={href(lang, item.path)} aria-current={on ? "page" : undefined}
                    className={`relative py-3 font-medium whitespace-nowrap after:absolute after:bottom-1.5 after:h-0.5 after:origin-right after:bg-bean after:transition-transform after:duration-500 after:ease-out-soft hover:after:origin-left hover:after:scale-x-100 ${products ? "pl-3 pr-0.5 after:left-3 after:right-0.5" : "px-3 after:inset-x-3"} ${on ? "after:scale-x-100" : "after:scale-x-0"}`}>
                    {item.label[lang]}
                  </Link>
                  {products && (
                    <>
                      <button type="button" aria-expanded={drop} aria-controls="products-menu" 
                        /* Hover has already opened it for a mouse, so that first click must not close it again. */
                        onClick={(e) => { const justHovered = e.timeStamp - hoveredAt.current < 600; setDrop((v) => justHovered || !v); }}
                        aria-label={t("Show product categories", "தயாரிப்பு வகைகளைக் காட்டு")} className="grid size-8 place-items-center">
                        <ChevronDown className={`size-4 transition-transform duration-300 ${drop ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                      <div id="products-menu" className={`absolute inset-x-0 top-full border-t border-bark/10 bg-cream text-bark shadow-[0_30px_50px_-30px_rgb(29_18_12/0.5)] transition-[opacity,visibility,translate] duration-250 ${drop ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
                        <div className="mx-auto grid w-[min(100%-2rem,96rem)] grid-cols-[1fr_1.35fr] gap-14 py-10">
                          <ul className="self-center">
                            {categories.map((c) => (
                              <li key={c.id} className="border-b border-bark/12 last:border-0">
                                <Link href={`${href(lang, "/products")}?category=${c.id}`} onClick={() => setDrop(false)} className="serif block py-3 text-[1.75rem] transition-[padding,color] duration-400 ease-out-soft hover:pl-4 hover:text-chilli">{c.name[lang]}</Link>
                              </li>
                            ))}
                          </ul>
                          <PackRow lang={lang} />
                        </div>
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-0.5 nav:ml-2">
          <div className="hidden sm:block">{langLink}</div>
          <button type="button" className={iconBtn} onClick={() => search.current?.showModal()} aria-label={t("Search products and recipes", "தேடுக")}><Search className="size-5" aria-hidden /></button>
          <a href={whatsappUrl(generalMessage(lang))} target="_blank" rel="noopener noreferrer" aria-label={t("Chat on WhatsApp", "வாட்ஸ்அப்பில் பேசுங்கள்")} className="ml-1 grid size-11 place-items-center rounded-full bg-leaf text-white transition-colors hover:bg-bark"><SocialIcon name="whatsapp" /></a>
          <button ref={toggle} type="button" className={`${iconBtn} nav:hidden`} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((v) => !v)}
            aria-label={menu ? t("Close menu", "பட்டியலை மூடு") : t("Open menu", "பட்டியலைத் திற")}>
            {menu ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-cream text-bark transition-[opacity,visibility] duration-250 nav:hidden ${menu ? "visible opacity-100" : "invisible opacity-0"}`}>
        <nav aria-label={t("Mobile", "மொபைல்")} className="wrap pb-10 pt-4">
          <ul>
            {nav.map((item) => (
              <li key={item.path} className="border-b border-bark/12">
                <Link href={href(lang, item.path)} onClick={() => setMenu(false)} aria-current={active(item.path) ? "page" : undefined} className="serif block py-3 text-[clamp(1.9rem,6vh,2.8rem)] aria-[current=page]:text-chilli">{item.label[lang]}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4"><Socials lang={lang} /><div className="rounded-full border border-bark/25">{langLink}</div></div>
        </nav>
      </div>
      <SearchDialog ref={search} lang={lang} />
    </header>
  );
}

function PackRow({ lang }: { lang: Lang }) {
  return (
    <ul className="flex items-end justify-end gap-6">
      {products.filter((p) => p.pack).map((p) => (
        <li key={p.slug} className="flex-1">
          <Link href={href(lang, `/products/${p.slug}`)} className="group block text-center">
            <span className="block overflow-hidden"><Image src={pack(p.pack!)} alt="" width={180} height={270} sizes="150px" className="mx-auto h-52 w-auto translate-y-2 object-contain object-bottom transition-transform duration-400 ease-out-soft group-hover:translate-y-0" /></span>
            <span className="mt-3 block border-t border-bark/20 pt-2 label group-hover:text-chilli">{p.name[lang]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
