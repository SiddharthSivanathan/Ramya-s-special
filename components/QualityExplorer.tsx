"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { processSteps } from "@/data/content";
import { pack, photo } from "@/lib/asset";
import { pick, type L, type Lang } from "@/lib/i18n";

const spices: { id: string; name: L; photo: string; colour: L; aroma: L; feel: L }[] = [
  {
    id: "chilli", name: { en: "Chilli", ta: "மிளகாய்" }, photo: "chilli-dried",
    colour: { en: "A deep, even red from stem to tip.", ta: "காம்பு முதல் நுனி வரை ஒரே சீரான அடர் சிவப்பு." },
    aroma: { en: "Warm and sharp, never musty.", ta: "காரமான மணம்; பூஞ்சை வாசனை கூடாது." },
    feel: { en: "Dry enough to snap when bent.", ta: "வளைத்தால் ஒடியும் அளவு உலர்ந்திருக்க வேண்டும்." },
  },
  {
    id: "coriander", name: { en: "Coriander", ta: "மல்லி" }, photo: "texture-coriander",
    colour: { en: "An even, light golden brown.", ta: "சீரான இளம் பொன்பழுப்பு நிறம்." },
    aroma: { en: "Sweet and fresh when crushed.", ta: "நசுக்கினால் இனிய, புதிய மணம்." },
    feel: { en: "Whole, dry seeds that crack easily.", ta: "உடையாத, உலர்ந்த, எளிதில் நொறுங்கும் விதைகள்." },
  },
  {
    id: "turmeric", name: { en: "Turmeric", ta: "மஞ்சள்" }, photo: "turmeric-root",
    colour: { en: "Bright orange-yellow at the break.", ta: "உடைத்தால் உள்ளே பளிச்சென்ற ஆரஞ்சு கலந்த மஞ்சள்." },
    aroma: { en: "Earthy and warm.", ta: "மண் வாசனை கலந்த இதமான மணம்." },
    feel: { en: "Hard fingers that break clean.", ta: "கடினமான, சுத்தமாக உடையும் கிழங்குகள்." },
  },
  {
    id: "pepper", name: { en: "Pepper", ta: "மிளகு" }, photo: "texture-pepper",
    colour: { en: "Dark brown to black, with few pale berries.", ta: "அடர் பழுப்பு முதல் கறுப்பு வரை; வெளிறியவை குறைவு." },
    aroma: { en: "Sharp enough to notice at once.", ta: "உடனே உணரக்கூடிய காரமான மணம்." },
    feel: { en: "Hard, wrinkled and heavy for its size.", ta: "கடினமான, சுருக்கங்கள் உள்ள, கனமான மிளகு." },
  },
];

/** Pick a spice to see what a good one looks, smells and feels like. */
export function SpicePicker({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [on, setOn] = useState(0);
  const spice = spices[on];
  return (
    <div className="grid items-center gap-x-20 gap-y-10 lg:grid-cols-[1.15fr_1fr]">
      <div className="stack relative aspect-[4/3] overflow-hidden bg-sand">
        {spices.map((s, i) => <div key={s.id} data-on={i === on}><Image src={photo(s.photo)} alt={i === on ? s.name[lang] : ""} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /></div>)}
      </div>
      <div>
        <div role="group" aria-label={t("Choose a spice", "மசாலாப் பொருளைத் தேர்ந்தெடுக்கவும்")} className="flex flex-wrap gap-2.5">
          {spices.map((s, i) => (
            <button key={s.id} type="button" aria-pressed={i === on} onClick={() => setOn(i)}
              className="label min-h-11 rounded-full border border-leaf/45 px-5 text-leaf transition-colors duration-300 hover:border-leaf aria-pressed:border-leaf aria-pressed:bg-leaf aria-pressed:text-white">{s.name[lang]}</button>
          ))}
        </div>
        <dl key={spice.id} aria-live="polite" className="page-in mt-9">
          {([[t("Colour", "நிறம்"), spice.colour], [t("Aroma", "மணம்"), spice.aroma], [t("Feel", "பதம்"), spice.feel]] as const).map(([k, v]) => (
            <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-x-5 border-t border-bark/15 py-5 last:border-b"><dt className="label pt-1 text-leaf">{k}</dt><dd className="lede">{v[lang]}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** The six production steps on one line; choose a step or move on to the next. */
export function ProcessSteps({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [on, setOn] = useState(0);
  const step = processSteps[on], last = processSteps.length - 1;
  return (
    <div>
      <ol className="relative grid grid-cols-6">
        <li aria-hidden className="absolute left-[8.333%] right-[8.333%] top-[1.375rem] h-px bg-bark/20"><span className="block h-full origin-left bg-leaf transition-transform duration-700 ease-out-soft" style={{ transform: `scaleX(${on / last})` }} /></li>
        {processSteps.map((s, i) => (
          <li key={s.title.en} className="relative">
            <button type="button" aria-current={i === on ? "step" : undefined} aria-label={`${i + 1}. ${s.title[lang]}`} onClick={() => setOn(i)} className="group flex w-full flex-col items-center gap-4 lg:px-3">
              <span className={`label grid size-11 place-items-center rounded-full border transition-colors duration-300 ${i <= on ? "border-leaf bg-leaf text-white" : "border-bark/30 bg-cream group-hover:border-leaf"}`}>{i + 1}</span>
              <span className={`label hidden text-balance text-center transition-colors lg:block ${i === on ? "text-bark" : "text-bark-soft"}`}>{s.title[lang]}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-10 grid items-center gap-x-20 gap-y-8 lg:mt-14 lg:grid-cols-[1fr_1.15fr]">
        <div className="max-lg:order-2">
          <div key={on} aria-live="polite" className="page-in lg:min-h-44">
            <h3 className="type-2">{step.title[lang]}</h3>
            <p className="lede mt-5 max-w-[38ch] text-bark-soft">{step.text[lang]}</p>
          </div>
          <button type="button" onClick={() => setOn(on === last ? 0 : on + 1)} className="btn btn-line mt-7">{on === last ? t("Start again", "மீண்டும் முதலிலிருந்து") : t("Next step", "அடுத்த படி")}<ArrowRight className="size-4" aria-hidden /></button>
        </div>
        <div className="stack relative aspect-[3/2] overflow-hidden bg-sand">
          {processSteps.map((s, i) => <div key={s.title.en} data-on={i === on}><Image src={s.photo.startsWith("@") ? pack(s.photo.slice(1)) : photo(s.photo)} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /></div>)}
        </div>
      </div>
    </div>
  );
}
