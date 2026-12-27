import type { L } from "@/lib/i18n";

export type RecipeCategory = "vegetarian" | "non-vegetarian" | "south-indian" | "special";
export const recipeCategories: { id: RecipeCategory; name: L }[] = [
  { id: "vegetarian", name: { en: "Vegetarian", ta: "சைவம்" } },
  { id: "non-vegetarian", name: { en: "Non-Vegetarian", ta: "அசைவம்" } },
  { id: "south-indian", name: { en: "Traditional South Indian", ta: "பாரம்பரிய தென்னிந்தியம்" } },
  { id: "special", name: { en: "Special Dishes", ta: "சிறப்பு உணவுகள்" } },
];

export const mainIngredients = {
  lentils: { en: "Lentils", ta: "பருப்பு" },
  chicken: { en: "Chicken", ta: "சிக்கன்" },
  mutton: { en: "Mutton", ta: "மட்டன்" },
  tomato: { en: "Tomato and tamarind", ta: "தக்காளி, புளி" },
  fish: { en: "Fish", ta: "மீன்" },
  vegetables: { en: "Mixed vegetables", ta: "காய்கறிகள்" },
  chickpeas: { en: "Chickpeas", ta: "கொண்டைக்கடலை" },
} satisfies Record<string, L>;

export const difficulties = {
  easy: { en: "Easy", ta: "எளிது" },
  medium: { en: "Medium", ta: "நடுத்தரம்" },
} satisfies Record<string, L>;

export type Recipe = {
  slug: string;
  name: L;
  intro: L;
  /** Dish photograph. Also needs a square, top-down crop named plate-<photo>.jpg for the thali. */
  photo: string;
  categories: RecipeCategory[];
  main: keyof typeof mainIngredients;
  minutes: number;
  serves: number;
  difficulty: keyof typeof difficulties;
  ingredients: L[];
  steps: L[];
  products: string[];
};

export const recipes: Recipe[] = [
  {
    slug: "south-indian-sambar",
    name: { en: "South Indian Sambar", ta: "தென்னிந்திய சாம்பார்" },
    intro: { en: "Toor dal, tamarind and vegetables, simmered until they agree with each other.", ta: "துவரம்பருப்பு, புளி, காய்கறிகள் ஒன்றாகக் கொதித்து இணையும் சுவை." },
    photo: "sambar", categories: ["vegetarian", "south-indian"], main: "lentils", minutes: 45, serves: 4, difficulty: "easy",
    ingredients: [
      { en: "¾ cup toor dal", ta: "துவரம்பருப்பு – ¾ கப்" },
      { en: "2 cups mixed vegetables (drumstick, carrot, brinjal, pumpkin)", ta: "காய்கறிகள் (முருங்கைக்காய், கேரட், கத்தரிக்காய், பூசணி) – 2 கப்" },
      { en: "10 small onions, peeled", ta: "சின்ன வெங்காயம் – 10" },
      { en: "1 tomato, chopped", ta: "நறுக்கிய தக்காளி – 1" },
      { en: "Lemon-sized ball of tamarind, soaked in 1½ cups water", ta: "எலுமிச்சை அளவு புளி (1½ கப் தண்ணீரில் ஊறவைத்தது)" },
      { en: "2 tbsp Sambar Powder", ta: "சாம்பார் பொடி – 2 மேசைக்கரண்டி" },
      { en: "¼ tsp Turmeric Powder", ta: "மஞ்சள் தூள் – ¼ தேக்கரண்டி" },
      { en: "2 tsp oil, 1 tsp mustard seeds, 2 dried chillies, 1 sprig curry leaves, a pinch of asafoetida", ta: "எண்ணெய் – 2 தேக்கரண்டி, கடுகு – 1 தேக்கரண்டி, காய்ந்த மிளகாய் – 2, கறிவேப்பிலை – 1 கொத்து, பெருங்காயம் – 1 சிட்டிகை" },
      { en: "Salt and coriander leaves", ta: "உப்பு, கொத்தமல்லி இலை – தேவையான அளவு" },
    ],
    steps: [
      { en: "Pressure cook the dal with turmeric until soft, then mash it.", ta: "பருப்பை மஞ்சள் தூளுடன் குக்கரில் மென்மையாக வேகவைத்து மசிக்கவும்." },
      { en: "Boil the vegetables and small onions in 2 cups of water with salt until half done.", ta: "காய்கறிகளையும் சின்ன வெங்காயத்தையும் உப்பு சேர்த்து 2 கப் தண்ணீரில் பாதி வேகும் வரை கொதிக்க விடவும்." },
      { en: "Squeeze and strain the tamarind. Add the water, tomato and Sambar Powder to the pot and simmer for 10 minutes, until the raw smell goes.", ta: "புளியைக் கரைத்து வடிகட்டவும். புளித் தண்ணீர், தக்காளி, சாம்பார் பொடி சேர்த்து பச்சை வாசனை போகும் வரை 10 நிமிடம் கொதிக்க விடவும்." },
      { en: "Stir in the mashed dal, adjust the thickness with hot water and bring to one gentle boil.", ta: "மசித்த பருப்பைச் சேர்த்து, தேவையான அளவு வெந்நீர் ஊற்றி, ஒரு கொதி வரும் வரை வைக்கவும்." },
      { en: "Heat the oil, crackle the mustard, add chillies, curry leaves and asafoetida, and pour over the sambar. Finish with coriander leaves.", ta: "எண்ணெயைச் சூடாக்கி கடுகு வெடித்ததும் மிளகாய், கறிவேப்பிலை, பெருங்காயம் சேர்த்து சாம்பாரில் ஊற்றவும். கொத்தமல்லி தூவவும்." },
    ],
    products: ["sambar-powder", "turmeric-powder", "chilli-powder"],
  },
  {
    slug: "chicken-chettinad",
    name: { en: "Chicken Chettinad", ta: "செட்டிநாடு சிக்கன்" },
    intro: { en: "Dark, peppery and roasted. A dish that announces itself from the stairwell.", ta: "கருமையான நிறம், மிளகுக் காரம், வறுத்த மசாலா மணம். வாசலிலேயே பசியைத் தூண்டும்." },
    photo: "chettinad", categories: ["non-vegetarian", "south-indian", "special"], main: "chicken", minutes: 60, serves: 4, difficulty: "medium",
    ingredients: [
      { en: "750 g chicken, curry cut", ta: "சிக்கன் (கறித் துண்டுகள்) – 750 கிராம்" },
      { en: "2 onions, finely sliced", ta: "மெல்லியதாக நறுக்கிய வெங்காயம் – 2" },
      { en: "2 tomatoes, chopped", ta: "நறுக்கிய தக்காளி – 2" },
      { en: "1½ tbsp ginger garlic paste", ta: "இஞ்சி பூண்டு விழுது – 1½ மேசைக்கரண்டி" },
      { en: "2 tbsp Chicken Masala", ta: "சிக்கன் மசாலா – 2 மேசைக்கரண்டி" },
      { en: "1 tsp Chilli Powder", ta: "மிளகாய்த் தூள் – 1 தேக்கரண்டி" },
      { en: "½ tsp Garam Masala", ta: "கரம் மசாலா – ½ தேக்கரண்டி" },
      { en: "¼ cup grated coconut, roasted and ground", ta: "வறுத்து அரைத்த தேங்காய்த் துருவல் – ¼ கப்" },
      { en: "3 tbsp sesame oil, 2 sprigs curry leaves, salt", ta: "நல்லெண்ணெய் – 3 மேசைக்கரண்டி, கறிவேப்பிலை – 2 கொத்து, உப்பு" },
    ],
    steps: [
      { en: "Heat the oil, add curry leaves and onions, and fry until deep golden.", ta: "எண்ணெயைச் சூடாக்கி கறிவேப்பிலை, வெங்காயம் சேர்த்து நன்கு பொன்னிறமாகும் வரை வதக்கவும்." },
      { en: "Add the ginger garlic paste and cook for 2 minutes, then add the tomatoes and cook until they collapse.", ta: "இஞ்சி பூண்டு விழுதைச் சேர்த்து 2 நிமிடம் வதக்கி, தக்காளி சேர்த்துக் குழையும் வரை வேகவிடவும்." },
      { en: "Stir in the Chicken Masala and Chilli Powder on a low flame until oil separates.", ta: "குறைந்த தீயில் சிக்கன் மசாலா, மிளகாய்த் தூள் சேர்த்து எண்ணெய் பிரியும் வரை கிளறவும்." },
      { en: "Add the chicken and salt, coat well and cook on high for 5 minutes. Pour in 1 cup of water, cover and simmer for 20 minutes.", ta: "சிக்கன், உப்பு சேர்த்து நன்கு கலந்து அதிக தீயில் 5 நிமிடம் வதக்கவும். 1 கப் தண்ணீர் ஊற்றி மூடி, 20 நிமிடம் வேகவிடவும்." },
      { en: "Add the ground coconut and cook uncovered until the gravy clings to the chicken. Sprinkle Garam Masala, cover for 5 minutes and serve.", ta: "அரைத்த தேங்காயைச் சேர்த்து, மசாலா சிக்கனில் ஒட்டும் வரை மூடாமல் சமைக்கவும். கரம் மசாலா தூவி 5 நிமிடம் மூடி வைத்துப் பரிமாறவும்." },
    ],
    products: ["chicken-masala", "garam-masala", "chilli-powder"],
  },
  {
    slug: "mutton-curry",
    name: { en: "Mutton Curry", ta: "மட்டன் குழம்பு" },
    intro: { en: "Mutton and potato in a thin, deep red gravy. Best with plain rice.", ta: "அடர் சிவப்புக் குழம்பில் மட்டனும் உருளைக்கிழங்கும். வெள்ளைச் சாதத்துடன் அருமை." },
    photo: "mutton-curry", categories: ["non-vegetarian", "special"], main: "mutton", minutes: 90, serves: 4, difficulty: "medium",
    ingredients: [
      { en: "750 g mutton, bone in", ta: "எலும்புடன் மட்டன் – 750 கிராம்" },
      { en: "2 potatoes, halved", ta: "இரண்டாக நறுக்கிய உருளைக்கிழங்கு – 2" },
      { en: "2 onions and 2 tomatoes, chopped", ta: "நறுக்கிய வெங்காயம் – 2, தக்காளி – 2" },
      { en: "2 tbsp ginger garlic paste", ta: "இஞ்சி பூண்டு விழுது – 2 மேசைக்கரண்டி" },
      { en: "3 tbsp Mutton Masala", ta: "மட்டன் மசாலா – 3 மேசைக்கரண்டி" },
      { en: "1 tbsp Coriander Powder", ta: "மல்லித் தூள் – 1 மேசைக்கரண்டி" },
      { en: "½ tsp Turmeric Powder", ta: "மஞ்சள் தூள் – ½ தேக்கரண்டி" },
      { en: "3 tbsp oil, 1 bay leaf, 1 cinnamon stick, salt", ta: "எண்ணெய் – 3 மேசைக்கரண்டி, பிரியாணி இலை – 1, பட்டை – 1 துண்டு, உப்பு" },
    ],
    steps: [
      { en: "Mix the mutton with turmeric, half the Mutton Masala and salt. Rest for 30 minutes.", ta: "மட்டனில் மஞ்சள் தூள், பாதி மட்டன் மசாலா, உப்பு கலந்து 30 நிமிடம் ஊறவைக்கவும்." },
      { en: "Heat the oil in a pressure cooker with the bay leaf and cinnamon. Brown the onions, then fry the ginger garlic paste.", ta: "குக்கரில் எண்ணெயைச் சூடாக்கி பிரியாணி இலை, பட்டை சேர்க்கவும். வெங்காயத்தைப் பொன்னிறமாக வதக்கி, இஞ்சி பூண்டு விழுதைச் சேர்த்து வதக்கவும்." },
      { en: "Add tomatoes, Coriander Powder and the remaining masala. Cook until oil separates.", ta: "தக்காளி, மல்லித் தூள், மீதமுள்ள மசாலா சேர்த்து எண்ணெய் பிரியும் வரை வதக்கவும்." },
      { en: "Add the mutton and sear for 5 minutes. Pour in 2½ cups of water and pressure cook until tender, about 20 minutes on a low flame.", ta: "மட்டனைச் சேர்த்து 5 நிமிடம் வதக்கவும். 2½ கப் தண்ணீர் ஊற்றி, குறைந்த தீயில் சுமார் 20 நிமிடம் குக்கரில் வேகவைக்கவும்." },
      { en: "Open once the pressure falls, add the potatoes and simmer until they are soft.", ta: "அழுத்தம் இறங்கியதும் திறந்து, உருளைக்கிழங்கு சேர்த்து மென்மையாகும் வரை கொதிக்க விடவும்." },
    ],
    products: ["mutton-masala", "coriander-powder", "turmeric-powder"],
  },
  {
    slug: "pepper-rasam",
    name: { en: "Pepper Rasam", ta: "மிளகு ரசம்" },
    intro: { en: "Ready in twenty minutes. Pour it over rice, or drink it from a tumbler.", ta: "இருபது நிமிடத்தில் தயார். சாதத்தில் ஊற்றிச் சாப்பிடலாம்; டம்ளரில் ஊற்றியும் குடிக்கலாம்." },
    photo: "rasam", categories: ["vegetarian", "south-indian"], main: "tomato", minutes: 20, serves: 4, difficulty: "easy",
    ingredients: [
      { en: "2 ripe tomatoes, crushed by hand", ta: "கையால் மசித்த பழுத்த தக்காளி – 2" },
      { en: "Small ball of tamarind, soaked in 2 cups water", ta: "சிறிய உருண்டை புளி (2 கப் தண்ணீரில் ஊறவைத்தது)" },
      { en: "1½ tbsp Rasam Powder", ta: "ரசப் பொடி – 1½ மேசைக்கரண்டி" },
      { en: "½ tsp Pepper Powder", ta: "மிளகுத் தூள் – ½ தேக்கரண்டி" },
      { en: "4 garlic cloves, crushed", ta: "நசுக்கிய பூண்டு – 4 பல்" },
      { en: "½ cup thin cooked dal water", ta: "பருப்புத் தண்ணீர் – ½ கப்" },
      { en: "2 tsp ghee, ½ tsp mustard seeds, ½ tsp cumin, 1 sprig curry leaves", ta: "நெய் – 2 தேக்கரண்டி, கடுகு – ½ தேக்கரண்டி, சீரகம் – ½ தேக்கரண்டி, கறிவேப்பிலை – 1 கொத்து" },
      { en: "Salt and coriander leaves", ta: "உப்பு, கொத்தமல்லி இலை – தேவையான அளவு" },
    ],
    steps: [
      { en: "Strain the tamarind water into a pot. Add tomatoes, garlic and salt and simmer for 8 minutes.", ta: "புளித் தண்ணீரை வடிகட்டிப் பாத்திரத்தில் ஊற்றவும். தக்காளி, பூண்டு, உப்பு சேர்த்து 8 நிமிடம் கொதிக்க விடவும்." },
      { en: "Stir in the Rasam Powder, Pepper Powder and dal water.", ta: "ரசப் பொடி, மிளகுத் தூள், பருப்புத் தண்ணீர் சேர்த்துக் கலக்கவும்." },
      { en: "Heat gently until froth rises to the edge, then switch off. Do not let it boil hard.", ta: "மிதமான தீயில் நுரை கட்டி மேலெழும்பியதும் அடுப்பை அணைக்கவும். அதிகம் கொதிக்க விடக் கூடாது." },
      { en: "Crackle the mustard, cumin and curry leaves in ghee and pour over. Add coriander leaves and cover for 5 minutes.", ta: "நெய்யில் கடுகு, சீரகம், கறிவேப்பிலை தாளித்து ஊற்றவும். கொத்தமல்லி தூவி 5 நிமிடம் மூடி வைக்கவும்." },
    ],
    products: ["rasam-powder", "pepper-powder"],
  },
  {
    slug: "fish-curry",
    name: { en: "Fish Curry", ta: "மீன் குழம்பு" },
    intro: { en: "Tamarind first, fish last. Make it in the morning for dinner.", ta: "முதலில் புளி, கடைசியில் மீன். இரவு உணவுக்குக் காலையிலேயே செய்து வையுங்கள்." },
    photo: "fish-curry", categories: ["non-vegetarian", "south-indian"], main: "fish", minutes: 40, serves: 4, difficulty: "medium",
    ingredients: [
      { en: "600 g firm fish, cut into steaks", ta: "மீன் துண்டுகள் – 600 கிராம்" },
      { en: "15 small onions, sliced", ta: "நறுக்கிய சின்ன வெங்காயம் – 15" },
      { en: "2 tomatoes, chopped", ta: "நறுக்கிய தக்காளி – 2" },
      { en: "8 garlic cloves", ta: "பூண்டு – 8 பல்" },
      { en: "Lemon-sized ball of tamarind, soaked in 2 cups water", ta: "எலுமிச்சை அளவு புளி (2 கப் தண்ணீரில் ஊறவைத்தது)" },
      { en: "2½ tbsp Fish Curry Masala", ta: "மீன் குழம்பு மசாலா – 2½ மேசைக்கரண்டி" },
      { en: "½ tsp Turmeric Powder", ta: "மஞ்சள் தூள் – ½ தேக்கரண்டி" },
      { en: "4 tbsp sesame oil, ½ tsp fenugreek seeds, 1 sprig curry leaves, salt", ta: "நல்லெண்ணெய் – 4 மேசைக்கரண்டி, வெந்தயம் – ½ தேக்கரண்டி, கறிவேப்பிலை – 1 கொத்து, உப்பு" },
    ],
    steps: [
      { en: "Rub the fish with turmeric and salt and set it aside.", ta: "மீனில் மஞ்சள் தூள், உப்பு தடவி வைக்கவும்." },
      { en: "Heat the oil, add fenugreek and curry leaves, then fry the onions and garlic until soft.", ta: "எண்ணெயைச் சூடாக்கி வெந்தயம், கறிவேப்பிலை சேர்த்து, வெங்காயம், பூண்டு மென்மையாகும் வரை வதக்கவும்." },
      { en: "Add the tomatoes and cook down. Stir in the Fish Curry Masala for a minute.", ta: "தக்காளி சேர்த்துக் குழைய வதக்கவும். மீன் குழம்பு மசாலா சேர்த்து ஒரு நிமிடம் கிளறவும்." },
      { en: "Pour in the strained tamarind water and simmer for 15 minutes, until the gravy thickens and oil rises.", ta: "வடிகட்டிய புளித் தண்ணீரை ஊற்றி, குழம்பு கெட்டியாகி எண்ணெய் மேலே வரும் வரை 15 நிமிடம் கொதிக்க விடவும்." },
      { en: "Lower the flame, slide in the fish and cook for 7 to 8 minutes. Swirl the pot rather than stirring. Rest before serving.", ta: "தீயைக் குறைத்து மீனைச் சேர்த்து 7–8 நிமிடம் வேகவிடவும். கரண்டியால் கிளறாமல் பாத்திரத்தை மெதுவாகச் சுழற்றவும். சிறிது நேரம் கழித்துப் பரிமாறவும்." },
    ],
    products: ["fish-curry-masala", "turmeric-powder", "chilli-powder"],
  },
  {
    slug: "vegetable-kurma",
    name: { en: "Vegetable Kurma", ta: "காய்கறி குருமா" },
    intro: { en: "Coconut, cashew and soft vegetables. The reason to make extra parottas.", ta: "தேங்காய், முந்திரி, மென்மையான காய்கறிகள். கூடுதல் பரோட்டா கேட்க வைக்கும்." },
    photo: "kurma", categories: ["vegetarian", "special"], main: "vegetables", minutes: 40, serves: 4, difficulty: "easy",
    ingredients: [
      { en: "3 cups mixed vegetables (carrot, beans, peas, cauliflower, potato)", ta: "காய்கறிகள் (கேரட், பீன்ஸ், பட்டாணி, காலிஃபிளவர், உருளைக்கிழங்கு) – 3 கப்" },
      { en: "1 onion and 1 tomato, chopped", ta: "நறுக்கிய வெங்காயம் – 1, தக்காளி – 1" },
      { en: "½ cup grated coconut, ground with 8 cashews", ta: "8 முந்திரியுடன் அரைத்த தேங்காய்த் துருவல் – ½ கப்" },
      { en: "1 tbsp ginger garlic paste", ta: "இஞ்சி பூண்டு விழுது – 1 மேசைக்கரண்டி" },
      { en: "1 tbsp Coriander Powder", ta: "மல்லித் தூள் – 1 மேசைக்கரண்டி" },
      { en: "½ tsp Chilli Powder", ta: "மிளகாய்த் தூள் – ½ தேக்கரண்டி" },
      { en: "1 tsp Garam Masala", ta: "கரம் மசாலா – 1 தேக்கரண்டி" },
      { en: "2 tbsp oil, salt, coriander leaves", ta: "எண்ணெய் – 2 மேசைக்கரண்டி, உப்பு, கொத்தமல்லி இலை" },
    ],
    steps: [
      { en: "Heat the oil and soften the onion. Add ginger garlic paste, then the tomato, and cook down.", ta: "எண்ணெயைச் சூடாக்கி வெங்காயத்தை வதக்கவும். இஞ்சி பூண்டு விழுது, பின் தக்காளி சேர்த்துக் குழைய வதக்கவும்." },
      { en: "Add Coriander Powder and Chilli Powder and stir for a minute.", ta: "மல்லித் தூள், மிளகாய்த் தூள் சேர்த்து ஒரு நிமிடம் கிளறவும்." },
      { en: "Add the vegetables, salt and 2 cups of water. Cover and cook for 12 to 15 minutes.", ta: "காய்கறிகள், உப்பு, 2 கப் தண்ணீர் சேர்த்து மூடி 12–15 நிமிடம் வேகவிடவும்." },
      { en: "Stir in the coconut and cashew paste and simmer for 5 minutes.", ta: "தேங்காய், முந்திரி விழுதைச் சேர்த்து 5 நிமிடம் கொதிக்க விடவும்." },
      { en: "Finish with Garam Masala and coriander leaves.", ta: "கரம் மசாலா, கொத்தமல்லி தூவி இறக்கவும்." },
    ],
    products: ["garam-masala", "coriander-powder", "chilli-powder"],
  },
  {
    slug: "channa-masala",
    name: { en: "Channa Masala", ta: "சன்னா மசாலா" },
    intro: { en: "Chickpeas in a thick onion and tomato gravy, for pooris straight off the pan.", ta: "கெட்டியான வெங்காயத் தக்காளி கிரேவியில் கொண்டைக்கடலை. சூடான பூரிக்கு ஏற்ற துணை." },
    photo: "channa", categories: ["vegetarian", "special"], main: "chickpeas", minutes: 50, serves: 4, difficulty: "easy",
    ingredients: [
      { en: "1½ cups chickpeas, soaked overnight", ta: "இரவு முழுவதும் ஊறவைத்த கொண்டைக்கடலை – 1½ கப்" },
      { en: "2 onions, finely chopped", ta: "பொடியாக நறுக்கிய வெங்காயம் – 2" },
      { en: "3 tomatoes, puréed", ta: "அரைத்த தக்காளி – 3" },
      { en: "1 tbsp ginger garlic paste", ta: "இஞ்சி பூண்டு விழுது – 1 மேசைக்கரண்டி" },
      { en: "1 tbsp Coriander Powder", ta: "மல்லித் தூள் – 1 மேசைக்கரண்டி" },
      { en: "1 tsp Chilli Powder", ta: "மிளகாய்த் தூள் – 1 தேக்கரண்டி" },
      { en: "1 tsp Garam Masala", ta: "கரம் மசாலா – 1 தேக்கரண்டி" },
      { en: "¼ tsp Turmeric Powder", ta: "மஞ்சள் தூள் – ¼ தேக்கரண்டி" },
      { en: "3 tbsp oil, 1 tsp cumin seeds, salt, lemon", ta: "எண்ணெய் – 3 மேசைக்கரண்டி, சீரகம் – 1 தேக்கரண்டி, உப்பு, எலுமிச்சை" },
    ],
    steps: [
      { en: "Pressure cook the chickpeas with salt until soft. Keep the cooking water.", ta: "கொண்டைக்கடலையை உப்பு சேர்த்துக் குக்கரில் மென்மையாக வேகவைக்கவும். வேகவைத்த தண்ணீரை எடுத்து வைக்கவும்." },
      { en: "Crackle the cumin in oil, brown the onions, then add ginger garlic paste.", ta: "எண்ணெயில் சீரகம் தாளித்து, வெங்காயத்தைப் பொன்னிறமாக வதக்கி, இஞ்சி பூண்டு விழுது சேர்க்கவும்." },
      { en: "Add the tomato purée with coriander, chilli and turmeric. Cook until it thickens and leaves oil.", ta: "தக்காளி விழுது, மல்லி, மிளகாய், மஞ்சள் தூள் சேர்த்துக் கெட்டியாகி எண்ணெய் பிரியும் வரை சமைக்கவும்." },
      { en: "Add the chickpeas and 1 cup of their water. Mash a few against the side of the pan and simmer for 10 minutes.", ta: "கொண்டைக்கடலையையும் 1 கப் வேகவைத்த தண்ணீரையும் சேர்க்கவும். சிலவற்றை மசித்து, 10 நிமிடம் கொதிக்க விடவும்." },
      { en: "Finish with Garam Masala and a squeeze of lemon.", ta: "கரம் மசாலா தூவி, எலுமிச்சைச் சாறு பிழிந்து இறக்கவும்." },
    ],
    products: ["garam-masala", "coriander-powder", "chilli-powder", "turmeric-powder"],
  },
];

export const getRecipe = (slug: string) => recipes.find((r) => r.slug === slug);
export const recipesFor = (productSlug: string) => recipes.filter((r) => r.products.includes(productSlug));
