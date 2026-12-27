/** GSAP is fetched only when the page is ready for it, so it never delays the first paint. */
export async function loadGsap() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
}
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const WIDE_MOTION = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
