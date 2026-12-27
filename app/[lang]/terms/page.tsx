import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";
type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang), t = pick(lang);
  return seo(lang, "/terms", t("Terms and Conditions", "விதிமுறைகள்"), t("Terms for using the Ramya's Special website.", "Ramya's Special இணையதளத்தைப் பயன்படுத்துவதற்கான விதிமுறைகள்."));
}
export default async function Terms({ params }: Props) {
  const lang = asLang((await params).lang), t = pick(lang);
  return <LegalPage title={t("Terms and Conditions", "விதிமுறைகள்")} note={t("Draft for the company's legal review", "நிறுவனத்தின் சட்ட ஆய்வுக்கான வரைவு")} sections={[
    [t("About this website", "இந்தத் தளம் பற்றி"), t("This website presents our products and receives enquiries. It does not sell products or take payments.", "இந்தத் தளம் எங்கள் தயாரிப்புகளை அறிமுகப்படுத்தி விசாரணைகளைப் பெறுகிறது. இங்கு விற்பனையோ பணப் பரிவர்த்தனையோ இல்லை.")],
    [t("Product information", "தயாரிப்பு விவரங்கள்"), t("Always follow the ingredients, allergens, storage and use-by details printed on the pack. If the website and the pack differ, the pack is correct.", "பொதியில் அச்சிடப்பட்ட சேர்மானங்கள், ஒவ்வாமை, சேமிப்பு, பயன்பாட்டுத் தேதி விவரங்களையே பின்பற்றவும். தளத்திற்கும் பொதிக்கும் வேறுபாடு இருந்தால் பொதியில் உள்ளதே சரியானது.")],
    [t("Recipes", "சமையல் குறிப்புகள்"), t("Times and quantities are a guide. Adjust them to your stove and taste, and make sure meat and fish are cooked through.", "நேரமும் அளவும் வழிகாட்டுதலே. உங்கள் அடுப்புக்கும் சுவைக்கும் ஏற்ப மாற்றிக்கொள்ளுங்கள்; இறைச்சியும் மீனும் முழுமையாக வெந்திருப்பதை உறுதி செய்யுங்கள்.")],
    [t("Enquiries", "விசாரணைகள்"), t("Sending an enquiry does not create a distribution or supply agreement. Terms are agreed separately in writing.", "விசாரணை அனுப்புவது விநியோக ஒப்பந்தம் ஆகாது. விதிமுறைகள் தனியே எழுத்துப்பூர்வமாக முடிவு செய்யப்படும்.")],
    [t("Brand and content", "பிராண்ட், உள்ளடக்கம்"), t("The Ramya's Special name, logo and pack designs may not be used without permission.", "Ramya's Special பெயர், லோகோ, பொதி வடிவமைப்புகளை அனுமதியின்றிப் பயன்படுத்தக் கூடாது.")],
  ]} />;
}
