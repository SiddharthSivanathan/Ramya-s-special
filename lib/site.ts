/**
 * Company facts. Everything set to `null` has not been supplied yet and is
 * shown on the site as a clearly marked placeholder. Fill it in here once and
 * every page updates.
 */
import type { L } from "./i18n";

/** The public address: your own domain once NEXT_PUBLIC_SITE_URL is set, otherwise the one Vercel gives the live site. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const chosen = process.env.NEXT_PUBLIC_SITE_URL;
const url = chosen && !(vercelHost && chosen.includes("localhost")) ? chosen : vercelHost ? `https://${vercelHost}` : "http://localhost:3000";

type Certification = { name: string; licence: string; image: string };

export const site = {
  name: "Ramya's Special",
  url: url.replace(/\/$/, ""),
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "") || null,
  phone: null as string | null,
  email: null as string | null,
  address: null as L | null,
  /** Address or place name that Google Maps should find. */
  mapsQuery: null as string | null,
  /** Each part appears on the About page as soon as it is filled in. Put the portrait in public/images, for example "/images/founder.jpg". */
  founder: {
    photo: null as string | null,
    name: null as string | null,
    role: null as L | null,
    bio: null as L | null,
    /** Short points about the founder, one line each: [{ en: "...", ta: "..." }] */
    points: null as L[] | null,
  },
  history: null as { year: string; text: L }[] | null,
  certifications: [] as Certification[],
  socials: {
    instagram: null as string | null,
    facebook: null as string | null,
    youtube: null as string | null,
  },
};
