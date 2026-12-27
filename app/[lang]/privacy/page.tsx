import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pick } from "@/lib/i18n";
import { asLang, seo } from "@/lib/seo";
type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang), t = pick(lang);
  return seo(lang, "/privacy", t("Privacy Policy", "தனியுரிமைக் கொள்கை"), t("How this website handles the details you send us.", "நீங்கள் அனுப்பும் விவரங்களை இந்தத் தளம் எவ்வாறு கையாளுகிறது."));
}
export default async function Privacy({ params }: Props) {
  const lang = asLang((await params).lang), t = pick(lang);
  return <LegalPage title={t("Privacy Policy", "தனியுரிமைக் கொள்கை")} note={t("Draft for the company's legal review", "நிறுவனத்தின் சட்ட ஆய்வுக்கான வரைவு")} sections={[
    [t("What we collect", "நாங்கள் சேகரிப்பவை"), t("Only what you type into an enquiry form: your name, mobile number, email address, message and, for business enquiries, your business name, location, type and expected quantity.", "விசாரணைப் படிவத்தில் நீங்கள் உள்ளிடுபவை மட்டும்: பெயர், கைபேசி எண், மின்னஞ்சல், செய்தி; வணிக விசாரணைகளுக்கு நிறுவனத்தின் பெயர், இடம், வகை, எதிர்பார்க்கும் அளவு.")],
    [t("Why we use it", "பயன்பாடு"), t("To reply to your enquiry and follow up on it. We do not sell it.", "உங்கள் விசாரணைக்குப் பதிலளிக்கவும் தொடர்ந்து தொடர்பு கொள்ளவும் மட்டுமே. நாங்கள் அதை விற்பதில்லை.")],
    [t("Where it goes", "சேமிக்கும் இடம்"), t("Enquiries are kept in our database and sent to our team by email through our email service provider.", "விசாரணைகள் எங்கள் தரவுத்தளத்தில் சேமிக்கப்பட்டு, மின்னஞ்சல் சேவை வழங்குநர் மூலம் எங்கள் குழுவுக்கு அனுப்பப்படும்.")],
    [t("WhatsApp and maps", "வாட்ஸ்அப், வரைபடம்"), t("WhatsApp buttons open WhatsApp, and the contact page may load Google Maps. Their own privacy terms apply there.", "வாட்ஸ்அப் பொத்தான்கள் வாட்ஸ்அப்பைத் திறக்கும்; தொடர்புப் பக்கத்தில் கூகுள் வரைபடம் தோன்றலாம். அங்கு அவர்களின் தனியுரிமை விதிகள் பொருந்தும்.")],
    [t("Your choices", "உங்கள் உரிமைகள்"), t("Ask us at any time to see, correct or delete the details you sent, using any method on the contact page.", "நீங்கள் அனுப்பிய விவரங்களைப் பார்க்க, திருத்த அல்லது நீக்க, தொடர்புப் பக்கத்தின் வழியே எப்போது வேண்டுமானாலும் கேட்கலாம்.")],
  ]} />;
}
