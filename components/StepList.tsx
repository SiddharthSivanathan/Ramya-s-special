"use client";

import { useEffect, useRef, useState } from "react";

/** Method steps. The one at reading height is lit, so the cook can find their place at a glance. */
export function StepList({ steps }: { steps: string[] }) {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.i))), { rootMargin: "-42% 0px -56% 0px" });
    for (const el of list.current!.children) io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <ol ref={list}>
      {steps.map((s, i) => (
        <li key={i} data-i={i} data-on={i === on} className="group grid grid-cols-[3.5rem_1fr] border-t border-bark/20 py-9 sm:grid-cols-[6rem_1fr] lg:py-10">
          <span className="serif text-[3.2rem] leading-[0.85] text-bark/35 transition-colors duration-500 group-data-[on=true]:text-leaf sm:text-[4.6rem]" aria-hidden>{i + 1}</span>
          <p className="text-[clamp(1.15rem,1rem+0.7vw,1.6rem)] leading-normal text-bark/75 transition-colors duration-500 group-data-[on=true]:text-bark">{s}</p>
        </li>
      ))}
    </ol>
  );
}
