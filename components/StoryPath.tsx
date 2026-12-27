"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MOTION_OK } from "@/lib/motion";

type Leg = { d: string; top: number; bottom: number };

/**
 * One kolam line that joins every [data-stop] in the story, passing through each
 * [data-via] on the way. A trail of dots shows the whole route; the line is drawn
 * along it as the reader scrolls. Without motion the route is simply complete.
 */
export function StoryPath({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const lines = useRef<SVGSVGElement>(null);
  const [legs, setLegs] = useState<Leg[]>([]);

  useEffect(() => {
    const el = root.current!;
    const measure = () => {
      const o = el.getBoundingClientRect();
      const sway = o.width >= 1024 ? 62 : 9;
      const next: Leg[] = [];
      let points: [number, number][] = [];
      let side = 1;
      for (const m of el.querySelectorAll<HTMLElement>("[data-stop], [data-via]")) {
        const b = m.getBoundingClientRect();
        const x = b.left - o.left + b.width / 2, top = b.top - o.top, isStop = "stop" in m.dataset;
        const y = isStop ? top : top + b.height / 2;
        const last = points.at(-1);
        if (last) {
          // Keep to the current column, so the line only changes column in the open space above the next stop.
          const shifts = Math.abs(x - last[0]) > 90, end = shifts ? y - 104 : y;
          const turns = Math.floor((end - last[1]) / 300);
          for (let i = 1; i <= turns; i++) { points.push([last[0] + sway * side, last[1] + ((end - last[1]) * i) / (turns + 1)]); side = -side; }
          if (shifts) points.push([last[0], end]);
          points.push([x, y]);
        }
        if (!isStop) continue;
        if (points.length > 1) {
          const d = points.slice(1).reduce((s, [px, py], i) => { const [qx, qy] = points[i], mid = (qy + py) / 2; return `${s}C${qx} ${mid} ${px} ${mid} ${px} ${py}`; }, `M${points[0].join(" ")}`);
          next.push({ d, top: points[0][1], bottom: y });
        }
        points = [[x, top + b.height]];
      }
      setLegs(next);
    };
    measure();
    const sizes = new ResizeObserver(measure);
    sizes.observe(el);
    return () => sizes.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current!, mq = window.matchMedia(MOTION_OK);
    let frame = 0;
    const paint = () => {
      frame = 0;
      const reach = mq.matches ? window.innerHeight * 0.66 - el.getBoundingClientRect().top : Infinity;
      lines.current!.querySelectorAll<SVGPathElement>("[data-line]").forEach((p, i) => {
        const leg = legs[i];
        p.style.strokeDashoffset = String(1 - Math.min(1, Math.max(0, (reach - leg.top) / (leg.bottom - leg.top))));
      });
      el.querySelectorAll<HTMLElement>("[data-stop], [data-via]").forEach((m) => { if (m.getBoundingClientRect().top - el.getBoundingClientRect().top <= reach) m.dataset.on = "true"; });
      el.dataset.live = "true";
    };
    const ask = () => { frame ||= requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", ask, { passive: true });
    mq.addEventListener("change", ask);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", ask); mq.removeEventListener("change", ask); };
  }, [legs]);

  return (
    <div ref={root} className={`story relative ${className}`}>
      <svg ref={lines} aria-hidden className="pointer-events-none absolute inset-0 size-full" fill="none" stroke="currentColor">
        {legs.map((l) => <path key={`t${l.top}`} d={l.d} strokeWidth={4} strokeLinecap="round" strokeDasharray="0 18" opacity={0.38} />)}
        {legs.map((l) => <path key={`l${l.top}`} data-line d={l.d} pathLength={1} strokeWidth={2.75} strokeDasharray="1 1" strokeDashoffset={1} />)}
      </svg>
      {children}
    </div>
  );
}
