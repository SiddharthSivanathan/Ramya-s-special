# Ramya's Special website

Brand and business enquiry website in English and Tamil. Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP.
There is no cart, checkout, login or admin area, by design.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

### In VS Code

Open this folder with **File > Open Folder**, accept the recommended extensions, then run **Terminal > Run Task > Start website**
and open http://localhost:3000. Pages update as you save.

## Before going live

1. Set the variables below on the host.
2. Run `db/schema.sql` once against the PostgreSQL database.
3. Fill in `lib/site.ts`. Anything left as `null` shows as a dashed "to be added" label on the site.
4. Have a Tamil speaker read `/ta`, and a lawyer read the Privacy Policy and Terms.

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical links, sitemap, share previews. On Vercel, set it only when you add your own domain |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp recipient, digits only with country code. Until set, links open with the message ready but no recipient |
| `DATABASE_URL` | Storing enquiries |
| `RESEND_API_KEY`, `ENQUIRY_EMAIL_TO`, `ENQUIRY_EMAIL_FROM` | Enquiry emails. The sender must be on a domain verified in Resend |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Optional. Serves `public/images` from Cloudinary |

In development without `DATABASE_URL`, enquiries are written to `.data/enquiries.jsonl`. In production the form shows an
error instead of accepting an enquiry it cannot store.

## Where to change things

| To change | Edit |
| --- | --- |
| Phone, address, map, founder, history, certifications, social links | `lib/site.ts` |
| Founder's photograph | Save it as `public/images/founder.jpg`, then set `founder.photo` to `"/images/founder.jpg"` in `lib/site.ts` |
| About page | `app/[lang]/about/page.tsx`; arches, saree border and frames in `components/about/Tradition.tsx` |
| Products, sizes, ingredients, nutrition, finder suggestions | `data/products.ts` |
| Recipes | `data/recipes.ts` |
| Process steps, festivals, testimonials | `data/content.ts` |
| Homepage hero | `components/home/Hero.tsx` (the unused five-slide version is `HeroSlideshow.tsx`) |
| Homepage sections | `components/home` |
| Product page layouts per category | `components/ProductsExplorer.tsx` |
| Colours, type, spacing | `app/globals.css` |
| Scroll effects, cursor label, progress bar | `components/Motion.tsx`, `lib/motion.ts` |

**Fonts:** Instrument Serif (headlines), Manrope (body), DM Sans (navigation, labels, buttons). These have no Tamil
letters, so Tamil uses Noto Serif Tamil and Mukta Malar. All are set in `app/[lang]/layout.tsx`.

**Add a product:** add an entry to `products` in `data/products.ts`. Its page, search result, filters, comparison and
sitemap entry follow automatically. For a new pouch image, put a transparent WebP in `public/images/packs`.

**Testimonials:** the homepage section is hidden while every entry is a sample. To show it, put real feedback in
`data/content.ts` and set `sample: false` on that entry. Samples are never shown.

**Text in both languages:** page copy is written inline as `t("English", "தமிழ்")`; data uses `{ en, ta }`.
English lives at `/`, Tamil at `/ta`.
