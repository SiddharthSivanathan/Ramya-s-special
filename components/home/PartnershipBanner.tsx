import Image from "next/image";
import Link from "next/link";
import { pack, photo } from "@/lib/asset";
import { href, pick, type Lang } from "@/lib/i18n";

/** Red wholesale and distributor banner. Not on the homepage at present; the enquiry page is /partner. */
export function PartnershipBanner({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const partners = [t("Distributors", "விநியோகஸ்தர்கள்"), t("Wholesalers", "மொத்த வியாபாரிகள்"), t("Retailers", "சில்லறை வியாபாரிகள்"), t("Supermarkets", "சூப்பர் மார்க்கெட்டுகள்"), t("Grocery Stores", "மளிகைக் கடைகள்"), t("Hotels and Restaurants", "ஹோட்டல், உணவகங்கள்")];
  return (
    <section className="relative isolate overflow-hidden bg-chilli text-cream">
      <div data-drift className="absolute inset-0 -z-10 opacity-40 mix-blend-multiply"><Image src={photo("chilli-texture")} alt="" fill sizes="100vw" className="object-cover" /></div>
      <div className="wrap grid gap-x-16 gap-y-14 pt-24 lg:grid-cols-[1.35fr_1fr] lg:pt-36">
        <div className="lg:pb-36">
          <h2 data-lines className="type-display">{t("Grow Your Business With Us!", "எங்களுடன் உங்கள் வணிகத்தை வளருங்கள்!")}</h2>
          <p className="lede mt-7 max-w-[36ch]">{t("Partner with us and bring authentic Indian flavours to more customers.", "எங்களுடன் இணைந்து, உண்மையான இந்தியச் சுவையை இன்னும் பலரிடம் கொண்டு செல்லுங்கள்.")}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={`${href(lang, "/partner")}?type=distributor#enquiry`} data-magnetic className="btn btn-light">{t("Become a Distributor", "விநியோகஸ்தர் ஆகுங்கள்")}</Link>
            <Link href={`${href(lang, "/partner")}?type=wholesaler#enquiry`} data-magnetic className="btn btn-ghost">{t("Wholesale Enquiry", "மொத்த விற்பனை விசாரணை")}</Link>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-12">
          <ul>{partners.map((x) => <li key={x} className="serif type-3 border-t border-cream/35 py-3">{x}</li>)}</ul>
          <div className="flex items-end justify-center">
            {["rasam-powder", "sambar-powder", "turmeric-powder"].map((b, i) => <Image key={b} src={pack(b)} alt="" width={600} height={960} sizes="(min-width: 1024px) 14vw, 30vw" className={`h-auto w-1/3 translate-y-[6%] drop-shadow-[0_20px_30px_rgb(0_0_0/0.5)] ${i === 1 ? "z-10 -mx-[4%] w-[42%]!" : ""}`} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
