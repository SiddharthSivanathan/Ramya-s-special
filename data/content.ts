import type { L } from "@/lib/i18n";

/** Quality journey. Photos are representative stock until factory images are supplied. */
export const processSteps: { title: L; text: L; photo: string }[] = [
  {
    title: { en: "Raw Spice Selection", ta: "மூலப்பொருள் தேர்வு" },
    text: { en: "Whole spices are looked over for colour, aroma and dryness before they are accepted.", ta: "முழு மசாலாப் பொருட்களின் நிறம், மணம், உலர்தன்மை பார்த்துத் தேர்வு செய்யப்படுகிறது." },
    photo: "chilli-dried",
  },
  {
    title: { en: "Cleaning and Processing", ta: "சுத்தம் செய்தல்" },
    text: { en: "Stems, dust and stray matter are removed, and the spices are readied for grinding.", ta: "காம்பு, தூசி, தேவையற்ற பொருட்கள் நீக்கப்பட்டு அரைப்பதற்குத் தயாராகிறது." },
    photo: "coriander-seeds",
  },
  {
    title: { en: "Grinding", ta: "அரைத்தல்" },
    text: { en: "Each spice is ground to the texture its dish needs, from fine chilli to coarser pepper.", ta: "ஒவ்வொரு உணவுக்கும் ஏற்ற பதத்தில் மசாலா அரைக்கப்படுகிறது." },
    photo: "mortar",
  },
  {
    title: { en: "Blending", ta: "கலத்தல்" },
    text: { en: "Ground spices are combined to a set recipe so that every pack cooks the same way.", ta: "ஒவ்வொரு பொதியும் ஒரே சுவை தர, நிர்ணயித்த அளவில் பொடிகள் கலக்கப்படுகின்றன." },
    photo: "spice-spoons",
  },
  {
    title: { en: "Quality Inspection", ta: "தரப் பரிசோதனை" },
    text: { en: "Blends are checked for colour, aroma and consistency before they move to packing.", ta: "பொதி செய்வதற்கு முன் நிறம், மணம், சீரான தன்மை சரிபார்க்கப்படுகிறது." },
    photo: "spice-trays",
  },
  {
    title: { en: "Packaging", ta: "பொதி செய்தல்" },
    text: { en: "Finished powders are filled and sealed in Ramya's Special pouches and cartons.", ta: "தயாரான பொடிகள் Ramya's Special பைகளிலும் அட்டைப்பெட்டிகளிலும் நிரப்பி மூடப்படுகின்றன." },
    photo: "@shelf",
  },
];

export type Festival = {
  id: string; name: L; title: L; text: L; photo: string; recipe: string; products: string[];
  /** Set when a real campaign is running, e.g. { en: "Festive combo in stores", ta: "…" } */
  offer: L | null;
};
export const festivals: Festival[] = [
  {
    id: "pongal", name: { en: "Pongal", ta: "பொங்கல்" },
    title: { en: "When the pot boils over, lunch is not far behind.", ta: "பொங்கல் பொங்கட்டும், விருந்து தொடங்கட்டும்." },
    text: { en: "New rice, a clay pot and a sambar with every vegetable in season.", ta: "புத்தரிசி, மண்பானை, பருவக் காய்கறிகள் அனைத்தும் சேர்ந்த சாம்பார்." },
    photo: "pongal-pot", recipe: "south-indian-sambar", products: ["sambar-powder", "turmeric-powder"], offer: null,
  },
  {
    id: "tamil-new-year", name: { en: "Tamil New Year", ta: "தமிழ்ப் புத்தாண்டு" },
    title: { en: "A kolam at the door, six tastes on the leaf.", ta: "வாசலில் கோலம், இலையில் அறுசுவை." },
    text: { en: "Begin the year with a full meal, and rasam to close it.", ta: "அறுசுவை விருந்துடன் ஆண்டைத் தொடங்குங்கள்; நிறைவாக ரசம்." },
    photo: "kolam", recipe: "pepper-rasam", products: ["rasam-powder", "pepper-powder"], offer: null,
  },
  {
    id: "diwali", name: { en: "Diwali", ta: "தீபாவளி" },
    title: { en: "Lamps lit, guests in, curry on the stove.", ta: "விளக்கேற்றி, விருந்தினரை வரவேற்று, மணக்க மணக்கச் சமையல்." },
    text: { en: "The one morning when everyone eats together. Make plenty.", ta: "எல்லோரும் ஒன்றாக அமர்ந்து உண்ணும் காலை. நிறையச் சமையுங்கள்." },
    photo: "diya-tray", recipe: "mutton-curry", products: ["mutton-masala", "garam-masala"], offer: null,
  },
  {
    id: "onam", name: { en: "Onam", ta: "ஓணம்" },
    title: { en: "One banana leaf, room for everything.", ta: "ஒரு வாழை இலை, அத்தனை சுவைகள்." },
    text: { en: "A sadhya takes the whole house to cook and the whole afternoon to eat.", ta: "வீடே சேர்ந்து சமைத்து, மதியம் முழுவதும் ரசித்து உண்ணும் சத்யா விருந்து." },
    photo: "sadhya", recipe: "vegetable-kurma", products: ["sambar-powder", "coriander-powder"], offer: null,
  },
];

/** SAMPLE CONTENT. Replace with real, consented customer feedback and set `sample` to false. */
export const testimonials: { sample: boolean; name: L; text: L; product: string; rating: number }[] = [
  { sample: true, name: { en: "Customer name", ta: "வாடிக்கையாளர் பெயர்" }, product: "sambar-powder", rating: 5,
    text: { en: "Sample text. A home cook's words about their everyday sambar will appear here.", ta: "மாதிரி உரை. அன்றாட சாம்பார் பற்றி வாடிக்கையாளர் கூறும் கருத்து இங்கே இடம்பெறும்." } },
  { sample: true, name: { en: "Customer name", ta: "வாடிக்கையாளர் பெயர்" }, product: "chicken-masala", rating: 5,
    text: { en: "Sample text. Feedback from a family that cooks chicken every Sunday will appear here.", ta: "மாதிரி உரை. ஞாயிறுதோறும் சிக்கன் சமைக்கும் குடும்பத்தின் கருத்து இங்கே இடம்பெறும்." } },
  { sample: true, name: { en: "Shop or restaurant name", ta: "கடை அல்லது உணவகத்தின் பெயர்" }, product: "garam-masala", rating: 5,
    text: { en: "Sample text. A retailer's or chef's experience with the range will appear here.", ta: "மாதிரி உரை. சில்லறை வணிகர் அல்லது சமையல் கலைஞரின் அனுபவம் இங்கே இடம்பெறும்." } },
];
/** Samples never reach the site. The homepage section appears once at least one entry has sample: false. */
export const realTestimonials = testimonials.filter((x) => !x.sample);
