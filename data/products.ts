import type { L } from "@/lib/i18n";

export type CategoryId = "traditional" | "non-veg" | "blended" | "pure" | "mixes";

/** `texture` is the macro photograph shown behind the category and its products. */
export type Category = { id: CategoryId; name: L; text: L; photo: string; texture: string };

export const categories: Category[] = [
  {
    id: "traditional",
    name: { en: "Traditional Masala Powders", ta: "பாரம்பரிய மசாலா பொடிகள்" },
    text: {
      en: "The powders behind the daily South Indian meal: sambar at noon, rasam to follow.",
      ta: "தினசரி தென்னிந்திய உணவின் அடிப்படைப் பொடிகள்: மதியம் சாம்பார், அடுத்து ரசம்.",
    },
    photo: "sambar",
    texture: "sambar",
  },
  {
    id: "non-veg",
    name: { en: "Non-Vegetarian Masalas", ta: "அசைவ மசாலாக்கள்" },
    text: {
      en: "Fuller, darker blends for chicken, mutton and fish.",
      ta: "சிக்கன், மட்டன், மீன் சமையலுக்கான காரசாரமான மசாலாக்கள்.",
    },
    photo: "chettinad",
    texture: "chettinad",
  },
  {
    id: "blended",
    name: { en: "Special Blended Masalas", ta: "சிறப்பு கலவை மசாலாக்கள்" },
    text: {
      en: "Aromatic finishing blends, added late and used lightly.",
      ta: "கடைசியில் சிறிதளவு சேர்க்கும் நறுமண மசாலாக்கள்.",
    },
    photo: "garam-bowl",
    texture: "texture-garam",
  },
  {
    id: "pure",
    name: { en: "Pure Spice Powders", ta: "தனி மசாலாத் தூள்கள்" },
    text: {
      en: "Single spices for colour, heat and body: chilli, turmeric, coriander, pepper.",
      ta: "நிறம், காரம், சுவைக்கான தனித் தூள்கள்: மிளகாய், மஞ்சள், மல்லி, மிளகு.",
    },
    photo: "turmeric-root",
    texture: "chilli-texture",
  },
  {
    id: "mixes",
    name: { en: "Traditional Cooking Mixes", ta: "பாரம்பரிய சமையல் மிக்ஸ்கள்" },
    text: {
      en: "Everyday South Indian favourites, made simpler. This range is being finalised.",
      ta: "அன்றாட தென்னிந்திய உணவுகளை எளிதாக்கும் மிக்ஸ்கள். இந்த வரிசை தயாராகி வருகிறது.",
    },
    photo: "idli-leaf",
    texture: "texture-cardamom",
  },
];

export type Product = {
  slug: string;
  name: L;
  category: CategoryId;
  short: L;
  overview: L;
  /** General cooking guidance; exact quantities come from the printed label. */
  use: L;
  highlights: L[];
  /** Cut-out pouch from the supplied packaging photo. `null` until a pack shot is supplied. */
  pack: string | null;
  box: string | null;
  photos: string[];
  /** Macro spice photograph used full-bleed behind the product. */
  texture: string;
  /** Background tint taken from the pack itself. */
  tint: string;
  keywords: string;
  // Supplied by the client from the printed label. `null` shows a marked placeholder.
  sizes: string[] | null;
  ingredients: L | null;
  nutrition: { label: L; per100g: string }[] | null;
};

const pending = { sizes: null, ingredients: null, nutrition: null };

export const products: Product[] = [
  {
    slug: "sambar-powder",
    name: { en: "Sambar Powder", ta: "சாம்பார் பொடி" },
    category: "traditional",
    short: {
      en: "For the lentil and vegetable sambar that anchors a South Indian lunch.",
      ta: "தென்னிந்திய மதிய உணவின் மையமான பருப்பு, காய்கறி சாம்பாருக்கு.",
    },
    overview: {
      en: "Sambar brings together toor dal, tamarind and whatever vegetables the day offers. The powder is what turns those three into one dish. Ours is blended for exactly that pot, whether it is headed for rice, idli or dosa.",
      ta: "துவரம்பருப்பு, புளி, அன்றைய காய்கறிகள் ஆகியவற்றை ஒன்றாக இணைப்பது சாம்பார். அந்த மூன்றையும் ஒரே சுவையாக்குவது பொடிதான். சாதம், இட்லி, தோசை எதனுடன் பரிமாறினாலும் பொருந்தும் வகையில் கலக்கப்பட்டது.",
    },
    use: {
      en: "Stir into the tamarind water once the vegetables are half cooked and simmer until the raw smell leaves. Add the cooked dal, bring to one gentle boil and finish with a mustard and curry leaf tempering.",
      ta: "காய்கறிகள் பாதி வெந்ததும் புளித் தண்ணீரில் பொடியைச் சேர்த்து, பச்சை வாசனை போகும் வரை கொதிக்க விடவும். வெந்த பருப்பைச் சேர்த்து ஒரு கொதி வந்ததும் கடுகு, கறிவேப்பிலை தாளித்துச் சேர்க்கவும்.",
    },
    highlights: [
      { en: "Suits sambar for rice, idli, dosa and pongal", ta: "சாதம், இட்லி, தோசை, பொங்கலுக்கான சாம்பாருக்கு ஏற்றது" },
      { en: "Pouch and carton formats shown on the current packs", ta: "பை மற்றும் அட்டைப்பெட்டி வடிவங்களில் காட்டப்பட்டுள்ளது" },
      { en: "Pack carries the green vegetarian mark", ta: "பொதியில் பச்சை நிற சைவ முத்திரை உள்ளது" },
    ],
    pack: "sambar-powder",
    box: "box-sambar",
    photos: ["sambar", "sambar-idli", "curry-leaves"],
    texture: "texture-tempering",
    tint: "#e35f27",
    keywords: "sambhar dal lentil idli dosa சாம்பார்",
    ...pending,
  },
  {
    slug: "rasam-powder",
    name: { en: "Rasam Powder", ta: "ரசப் பொடி" },
    category: "traditional",
    short: {
      en: "For a thin, peppery, tamarind-sharp rasam with rice or on its own.",
      ta: "சாதத்துடனோ தனியாகவோ அருந்த ஏற்ற, மிளகு மணமும் புளிப்பும் கொண்ட ரசத்திற்கு.",
    },
    overview: {
      en: "Rasam is quick to make and easy to overdo. The powder goes in near the end and the pot comes off the heat as soon as it froths. That short time is all the spices need.",
      ta: "ரசம் விரைவில் தயாராகும்; ஆனால் அதிகம் கொதித்தால் சுவை மாறிவிடும். கடைசியில் பொடியைச் சேர்த்து, நுரை கட்டியதும் இறக்கிவிட வேண்டும். மசாலா மணம் இறங்க அந்த நேரமே போதும்.",
    },
    use: {
      en: "Simmer tomato and tamarind water first. Add the powder with thin dal water, heat until froth rises, then switch off. Finish with ghee, mustard, cumin and coriander leaves.",
      ta: "முதலில் தக்காளியையும் புளித் தண்ணீரையும் கொதிக்க விடவும். பருப்புத் தண்ணீருடன் பொடியைச் சேர்த்து நுரை கட்டியதும் அடுப்பை அணைக்கவும். நெய்யில் கடுகு, சீரகம் தாளித்து, கொத்தமல்லி தூவவும்.",
    },
    highlights: [
      { en: "Suits tomato, pepper, garlic and lemon rasam", ta: "தக்காளி, மிளகு, பூண்டு, எலுமிச்சை ரசத்திற்கு ஏற்றது" },
      { en: "Pouch and carton formats shown on the current packs", ta: "பை மற்றும் அட்டைப்பெட்டி வடிவங்களில் காட்டப்பட்டுள்ளது" },
      { en: "Pack carries the green vegetarian mark", ta: "பொதியில் பச்சை நிற சைவ முத்திரை உள்ளது" },
    ],
    pack: "rasam-powder",
    box: "box-rasam",
    photos: ["rasam", "pepper-bowl", "curry-leaves"],
    texture: "chilli-dried",
    tint: "#b8321b",
    keywords: "soup tamarind tomato pepper ரசம்",
    ...pending,
  },
  {
    slug: "chicken-masala",
    name: { en: "Chicken Masala", ta: "சிக்கன் மசாலா" },
    category: "non-veg",
    short: {
      en: "For gravies, dry roasts and the Sunday chicken curry.",
      ta: "குழம்பு, வறுவல், ஞாயிற்றுக்கிழமை சிக்கன் கறிக்கு.",
    },
    overview: {
      en: "A blend for chicken cooked on the bone or off it. Use it to build an onion and tomato gravy, or rub it in with curd and ginger garlic paste and let the chicken rest before roasting.",
      ta: "எலும்புடனும் எலும்பில்லாமலும் சமைக்கும் சிக்கனுக்கான மசாலா. வெங்காயம், தக்காளி சேர்த்த குழம்பிலும் பயன்படுத்தலாம்; தயிர், இஞ்சி பூண்டு விழுதுடன் கலந்து ஊறவைத்து வறுக்கவும் செய்யலாம்.",
    },
    use: {
      en: "Fry onions until brown, cook the tomatoes down, then add the masala and stir until oil separates. Add the chicken and cook covered until tender.",
      ta: "வெங்காயத்தைப் பொன்னிறமாக வதக்கி, தக்காளி குழையும் வரை வேகவிடவும். மசாலாவைச் சேர்த்து எண்ணெய் பிரியும் வரை கிளறவும். சிக்கனைச் சேர்த்து மூடி, வேகும் வரை சமைக்கவும்.",
    },
    highlights: [
      { en: "Works for both gravies and dry dishes", ta: "குழம்பு, வறுவல் இரண்டிற்கும் ஏற்றது" },
      { en: "Can be used as a marinade with curd", ta: "தயிருடன் கலந்து ஊறவைக்கவும் பயன்படுத்தலாம்" },
    ],
    pack: null,
    box: null,
    photos: ["chicken-curry", "chettinad", "spice-spoons"],
    texture: "chilli-dark",
    tint: "#8f2a16",
    keywords: "kozhi curry gravy roast கோழி சிக்கன்",
    ...pending,
  },
  {
    slug: "mutton-masala",
    name: { en: "Mutton Masala", ta: "மட்டன் மசாலா" },
    category: "non-veg",
    short: {
      en: "For slow-cooked mutton, where the masala has time to work.",
      ta: "மெதுவாக வேகும் மட்டனில் மசாலா முழுமையாக இறங்க.",
    },
    overview: {
      en: "Mutton asks for patience and a masala that holds up to a long simmer. This one is meant for kuzhambu, sukka and pressure-cooked curries alike.",
      ta: "மட்டனுக்குப் பொறுமையும், நீண்ட நேரம் கொதித்தாலும் சுவை குறையாத மசாலாவும் தேவை. குழம்பு, சுக்கா, குக்கரில் செய்யும் கறி அனைத்திற்கும் இது ஏற்றது.",
    },
    use: {
      en: "Coat the mutton with the masala, turmeric and salt before cooking. Fry with onions and ginger garlic paste, add water and simmer or pressure cook until soft.",
      ta: "சமைப்பதற்கு முன் மட்டனில் மசாலா, மஞ்சள், உப்பு கலந்து வைக்கவும். வெங்காயம், இஞ்சி பூண்டு விழுதுடன் வதக்கி, தண்ணீர் சேர்த்து மென்மையாகும் வரை வேகவிடவும்.",
    },
    highlights: [
      { en: "Suits kuzhambu, sukka and curries", ta: "குழம்பு, சுக்கா, கறி வகைகளுக்கு ஏற்றது" },
      { en: "Made for long, slow cooking", ta: "நீண்ட நேரம் மெதுவாகச் சமைப்பதற்கானது" },
    ],
    pack: null,
    box: null,
    photos: ["mutton-bowl", "mutton-curry", "star-anise"],
    texture: "star-anise",
    tint: "#5b2114",
    keywords: "goat lamb sukka kuzhambu ஆட்டுக்கறி மட்டன்",
    ...pending,
  },
  {
    slug: "garam-masala",
    name: { en: "Garam Masala", ta: "கரம் மசாலா" },
    category: "blended",
    short: {
      en: "The warm, aromatic finish. A pinch at the end is usually enough.",
      ta: "இறுதியில் சேர்க்கும் நறுமணம். ஒரு சிட்டிகையே போதும்.",
    },
    overview: {
      en: "Garam masala is about aroma more than heat. It goes in during the last few minutes, so the fragrance reaches the table instead of leaving with the steam.",
      ta: "கரம் மசாலாவில் காரத்தைவிட மணமே முக்கியம். கடைசி சில நிமிடங்களில் சேர்த்தால், அதன் மணம் ஆவியாகிப் போகாமல் உணவிலேயே தங்கும்.",
    },
    use: {
      en: "Sprinkle over curries, kurma or biryani in the final minutes, cover and rest briefly before serving.",
      ta: "குருமா, கறி, பிரியாணி தயாராகும் கடைசி நிமிடங்களில் தூவி, மூடி வைத்து, சிறிது நேரம் கழித்துப் பரிமாறவும்.",
    },
    highlights: [
      { en: "Suits kurma, biryani and North Indian gravies", ta: "குருமா, பிரியாணி, வட இந்திய கிரேவிகளுக்கு ஏற்றது" },
      { en: "Pouch and carton formats shown on the current packs", ta: "பை மற்றும் அட்டைப்பெட்டி வடிவங்களில் காட்டப்பட்டுள்ளது" },
      { en: "Pack carries the green vegetarian mark", ta: "பொதியில் பச்சை நிற சைவ முத்திரை உள்ளது" },
    ],
    pack: "garam-masala",
    box: "box-garam",
    photos: ["garam-bowl", "star-anise", "spice-table"],
    texture: "texture-garam",
    tint: "#8a3a1c",
    keywords: "biryani kurma aromatic கரம்",
    ...pending,
  },
  {
    slug: "chilli-powder",
    name: { en: "Chilli Powder", ta: "மிளகாய்த் தூள்" },
    category: "pure",
    short: {
      en: "Red colour and clear heat, for tempering, gravies and pickles.",
      ta: "சிவந்த நிறமும் காரமும் தரும்; தாளிப்பு, குழம்பு, ஊறுகாய்க்கு.",
    },
    overview: {
      en: "The most reached-for tin in the kitchen. Chilli powder sets the colour of a gravy as much as its heat, so it deserves a moment in warm oil before the water goes in.",
      ta: "சமையலறையில் அதிகம் கை போகும் டப்பா இதுதான். குழம்பின் காரத்தோடு நிறத்தையும் தீர்மானிப்பது மிளகாய்த் தூள். எனவே தண்ணீர் சேர்க்கும் முன் சூடான எண்ணெயில் சிறிது நேரம் வதக்கவும்.",
    },
    use: {
      en: "Add to warm oil on a low flame for a few seconds, then follow quickly with tomatoes or water so it does not burn.",
      ta: "குறைந்த தீயில் சூடான எண்ணெயில் சில நொடிகள் வதக்கி, கருகாமல் இருக்க உடனே தக்காளி அல்லது தண்ணீர் சேர்க்கவும்.",
    },
    highlights: [
      { en: "A base spice for most Indian gravies", ta: "பெரும்பாலான இந்தியக் குழம்புகளின் அடிப்படை" },
      { en: "Pouch and carton formats shown on the current packs", ta: "பை மற்றும் அட்டைப்பெட்டி வடிவங்களில் காட்டப்பட்டுள்ளது" },
      { en: "Pack carries the green vegetarian mark", ta: "பொதியில் பச்சை நிற சைவ முத்திரை உள்ளது" },
    ],
    pack: "chilli-powder",
    box: "box-chilli",
    photos: ["chilli-dried", "chilli-dark", "chilli-texture"],
    texture: "chilli-texture",
    tint: "#a62b17",
    keywords: "chili red hot mirchi milagai மிளகாய்",
    ...pending,
  },
  {
    slug: "turmeric-powder",
    name: { en: "Turmeric Powder", ta: "மஞ்சள் தூள்" },
    category: "pure",
    short: {
      en: "Golden colour and an earthy base for nearly every savoury dish.",
      ta: "கிட்டத்தட்ட எல்லாக் காரவகை உணவுகளுக்கும் பொன்னிறமும் மண்வாசனையும்.",
    },
    overview: {
      en: "Turmeric is rarely the main flavour and almost always missed when it is absent. It goes into dal as it boils, on to fish before frying, and into the pot at the start of most curries.",
      ta: "மஞ்சள் முக்கியச் சுவையாகத் தெரியாது; ஆனால் இல்லாவிட்டால் உடனே தெரியும். பருப்பு வேகும்போதும், மீனை வறுக்கும் முன்னும், பெரும்பாலான குழம்புகளின் தொடக்கத்திலும் சேர்க்கப்படுகிறது.",
    },
    use: {
      en: "Use a small pinch at a time. Add it early, with the oil or the cooking water, so its raw taste cooks out.",
      ta: "ஒரு சிட்டிகை போதும். பச்சை வாசனை போக, எண்ணெயிலோ வேகவைக்கும் தண்ணீரிலோ தொடக்கத்திலேயே சேர்க்கவும்.",
    },
    highlights: [
      { en: "Suits dal, curries, rice and marinades", ta: "பருப்பு, குழம்பு, சாதம், ஊறவைக்கும் கலவைகளுக்கு ஏற்றது" },
      { en: "Pouch and carton formats shown on the current packs", ta: "பை மற்றும் அட்டைப்பெட்டி வடிவங்களில் காட்டப்பட்டுள்ளது" },
      { en: "Pack carries the green vegetarian mark", ta: "பொதியில் பச்சை நிற சைவ முத்திரை உள்ளது" },
    ],
    pack: "turmeric-powder",
    box: "box-turmeric",
    photos: ["turmeric-root", "turmeric-bowl", "turmeric-texture"],
    texture: "texture-turmeric",
    tint: "#e08a12",
    keywords: "haldi manjal yellow மஞ்சள்",
    ...pending,
  },
  {
    slug: "coriander-powder",
    name: { en: "Coriander Powder", ta: "மல்லித் தூள்" },
    category: "pure",
    short: {
      en: "Body and mellow flavour. It thickens a gravy as it seasons it.",
      ta: "குழம்புக்குக் கெட்டித்தன்மையும் மிதமான சுவையும் தரும்.",
    },
    overview: {
      en: "If chilli gives a curry its edge, coriander gives it its middle. It is used by the spoonful where other spices go in by the pinch.",
      ta: "குழம்புக்குக் காரம் தருவது மிளகாய் என்றால், நிறைவான சுவை தருவது மல்லி. மற்ற மசாலாக்களைச் சிட்டிகை அளவில் சேர்க்கும் இடத்தில் இதை ஸ்பூன் அளவில் சேர்க்கலாம்.",
    },
    use: {
      en: "Add with chilli and turmeric after the onions soften, and stir on a low flame until the masala smells roasted.",
      ta: "வெங்காயம் வதங்கியதும் மிளகாய், மஞ்சள் தூளுடன் சேர்த்து, வறுத்த மணம் வரும் வரை குறைந்த தீயில் கிளறவும்.",
    },
    highlights: [
      { en: "Gives gravies body as well as flavour", ta: "சுவையுடன் குழம்புக்குக் கெட்டித்தன்மையும் தரும்" },
      { en: "Pairs with chilli and turmeric in most curries", ta: "பெரும்பாலான குழம்புகளில் மிளகாய், மஞ்சளுடன் சேரும்" },
    ],
    pack: null,
    box: null,
    photos: ["coriander-seeds", "whole-spices", "spice-market"],
    texture: "texture-coriander",
    tint: "#6d6a2c",
    keywords: "dhania malli kothamalli மல்லி தனியா",
    ...pending,
  },
  {
    slug: "pepper-powder",
    name: { en: "Pepper Powder", ta: "மிளகுத் தூள்" },
    category: "pure",
    short: {
      en: "Sharp, clean warmth for rasam, eggs, soups and dry fries.",
      ta: "ரசம், முட்டை, சூப், வறுவலுக்குக் கூர்மையான காரம்.",
    },
    overview: {
      en: "Pepper's heat arrives quickly and clears just as fast. Stir it in towards the end of cooking, or finish a plate with it at the table.",
      ta: "மிளகின் காரம் விரைவில் வந்து விரைவில் மறையும். சமையல் முடியும் நேரத்தில் சேர்க்கலாம்; பரிமாறும்போது மேலே தூவவும் செய்யலாம்.",
    },
    use: {
      en: "Add near the end of cooking, or sprinkle over the finished dish.",
      ta: "சமையல் முடியும் தருவாயில் சேர்க்கவும் அல்லது தயாரான உணவின் மேல் தூவவும்.",
    },
    highlights: [
      { en: "Suits rasam, pepper fry, eggs and soups", ta: "ரசம், மிளகு வறுவல், முட்டை, சூப்புக்கு ஏற்றது" },
      { en: "Useful at the stove and at the table", ta: "சமைக்கும்போதும் பரிமாறும்போதும் பயன்படும்" },
    ],
    pack: null,
    box: null,
    photos: ["pepper-bowl", "whole-spices", "mortar"],
    texture: "texture-pepper",
    tint: "#3d3230",
    keywords: "black pepper milagu kurumulagu மிளகு",
    ...pending,
  },
  {
    slug: "fish-curry-masala",
    name: { en: "Fish Curry Masala", ta: "மீன் குழம்பு மசாலா" },
    category: "non-veg",
    short: {
      en: "For tangy, tamarind-led fish kuzhambu that tastes better the next day.",
      ta: "மறுநாள் இன்னும் சுவை கூடும் புளிப்பான மீன் குழம்புக்கு.",
    },
    overview: {
      en: "Fish cooks in minutes, so the gravy has to be ready first. This masala is meant to simmer with tamarind until thick, with the fish slipped in last.",
      ta: "மீன் சில நிமிடங்களில் வெந்துவிடும்; எனவே குழம்பு முதலில் தயாராக வேண்டும். புளித் தண்ணீருடன் மசாலாவைக் கெட்டியாகும் வரை கொதிக்கவிட்டு, மீனைக் கடைசியில் சேர்க்கவும்.",
    },
    use: {
      en: "Simmer the masala in tamarind water with shallots and tomato until oil rises. Lower the flame, add the fish and cook without stirring.",
      ta: "சின்ன வெங்காயம், தக்காளியுடன் புளித் தண்ணீரில் மசாலாவைச் சேர்த்து எண்ணெய் மேலே வரும் வரை கொதிக்க விடவும். தீயைக் குறைத்து மீனைச் சேர்த்து, கிளறாமல் வேகவிடவும்.",
    },
    highlights: [
      { en: "Suits tamarind and coconut based gravies", ta: "புளி, தேங்காய் சேர்த்த குழம்புகளுக்கு ஏற்றது" },
      { en: "Can also be used as a rub for fish fry", ta: "மீன் வறுவலுக்கும் தடவிப் பயன்படுத்தலாம்" },
    ],
    pack: null,
    box: null,
    photos: ["fish-curry", "fish-green", "curry-leaves"],
    texture: "curry-leaves",
    tint: "#23343a",
    keywords: "meen kuzhambu seafood மீன்",
    ...pending,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;

/** Smart Masala Finder: what is cooking → which products, most relevant first. */
export type MealId = "vegetarian" | "chicken" | "mutton" | "fish" | "south-indian";
export const meals: { id: MealId; label: L; photo: string; products: string[] }[] = [
  { id: "vegetarian", label: { en: "Vegetarian", ta: "சைவம்" }, photo: "kurma", products: ["garam-masala", "coriander-powder", "turmeric-powder", "chilli-powder"] },
  { id: "chicken", label: { en: "Chicken", ta: "சிக்கன்" }, photo: "chicken-curry", products: ["chicken-masala", "garam-masala", "chilli-powder", "pepper-powder"] },
  { id: "mutton", label: { en: "Mutton", ta: "மட்டன்" }, photo: "mutton-bowl", products: ["mutton-masala", "coriander-powder", "garam-masala", "pepper-powder"] },
  { id: "fish", label: { en: "Fish", ta: "மீன்" }, photo: "fish-green", products: ["fish-curry-masala", "chilli-powder", "turmeric-powder", "coriander-powder"] },
  { id: "south-indian", label: { en: "Traditional South Indian Meals", ta: "பாரம்பரிய தென்னிந்திய உணவு" }, photo: "thali-leaf", products: ["sambar-powder", "rasam-powder", "turmeric-powder", "pepper-powder"] },
];
