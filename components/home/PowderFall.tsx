"use client";

import { useEffect, useRef } from "react";

const TONES = ["#f2b632", "#e09a18", "#ffd56a", "#c97f0f"];

/** Fine turmeric sifting down in slow motion. Runs only while its slide is on screen. */
export function PowderFall({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current, c = cv?.getContext("2d");
    if (!active || !cv || !c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dpr = Math.min(window.devicePixelRatio, 1.5);
    const w = (cv.width = cv.clientWidth * dpr), h = (cv.height = cv.clientHeight * dpr);
    const count = window.innerWidth < 768 ? 1100 : 3600;
    // Two sieved streams with a softer haze around them.
    const spread = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    const spawn = (y = -Math.random() * h * 0.2) => {
      const haze = Math.random() < 0.3, near = Math.random() < 0.08;
      return { x: w * ((Math.random() < 0.65 ? 0.7 : 0.82) + spread() * (haze ? 0.2 : 0.05)), y, v: h * (0.07 + Math.random() * 0.16) * (near ? 1.5 : 1),
        s: (near ? 2.8 : 0.9 + Math.random() * 1.1) * dpr, a: haze ? 0.45 : 0.95, p: Math.random() * 6.3, land: h * (0.6 + Math.random() * 0.3), t: TONES[(Math.random() * 4) | 0] };
    };
    const grains = Array.from({ length: count }, () => spawn(Math.random() * h * 0.8));
    let id = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      c.clearRect(0, 0, w, h);
      for (let i = 0; i < count; i++) {
        const g = grains[i];
        g.y += g.v * dt;
        g.x += Math.sin(now / 900 + g.p) * 6 * dpr * dt;
        if (g.y > g.land) { grains[i] = spawn(); continue; }
        c.globalAlpha = g.a * Math.min(1, (g.land - g.y) / (h * 0.08));
        c.fillStyle = g.t;
        c.fillRect(g.x, g.y, g.s, g.s * 1.5);
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [active]);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />;
}
