import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { href, pick, type Lang } from "@/lib/i18n";
import { Aperture } from "./Aperture";

/** The brand name over one faded word, held inside the logo's bean shape. */
export function Welcome({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <Aperture>
      <div className="@container">
        <div data-ap-title className="relative flex min-h-[24cqw] flex-col justify-center pl-[15%]">
          <span aria-hidden className="ghost serif">{t("WELCOME", "வணக்கம்")}</span>
          <p className={`relative font-semibold text-ember ${lang === "ta" ? "text-[max(0.85rem,2.5cqw)]" : "text-[max(0.75rem,2.5cqw)] uppercase tracking-[0.24em]"}`}>{t("From the ground up", "அடிமட்டத்திலிருந்து")}</p>
          <h2 id="welcome" className="serif relative mt-1 text-[max(2.1rem,8.9cqw)] leading-[1.05]">Ramya&rsquo;s Special</h2>
        </div>
        <div data-ap-copy>
          <p className="mt-7 text-[clamp(1.05rem,2.95cqw,1.3rem)] leading-[1.72] text-bark-soft">{t("We came into this trade from scratch, guided by the way masala is made at home: roast, rest, pound, sieve. Today our name is on sambar and rasam powders, meat and fish masalas, and everyday single spices.", "வெறுங்கையோடு இந்தத் தொழிலுக்கு வந்தோம். வீட்டில் மசாலா அரைக்கும் முறையே எங்களுக்கு வழிகாட்டி: வறுத்து, ஆறவைத்து, இடித்து, சலிப்பது. இன்று சாம்பார், ரசப் பொடிகள், இறைச்சி, மீன் மசாலாக்கள், தனி மசாலாத் தூள்கள் என எங்கள் பெயரில் பல தயாரிப்புகள்.")}</p>
          <Link href={href(lang, "/about")} className="group mt-5 inline-flex min-h-11 items-center gap-3 text-[clamp(1.05rem,2.9cqw,1.25rem)] font-semibold">
            {t("Read more", "மேலும் படிக்க")}<span className="sr-only">: {t("About Us", "எங்களைப் பற்றி")}</span>
            <ArrowRight className="size-5 transition-transform duration-500 ease-out-soft group-hover:translate-x-2" aria-hidden />
          </Link>
        </div>
      </div>
    </Aperture>
  );
}
