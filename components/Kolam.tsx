import { kolam } from "@/lib/kolam";

/** `drawn` below 1 leaves the line unfinished, with its remaining dots waiting. */
export function Kolam({ cols, rows, drawn = 1, className = "" }: { cols: number; rows: number; drawn?: number; className?: string }) {
  const k = kolam(cols, rows);
  return (
    <svg viewBox={k.viewBox} aria-hidden className={`kolam block ${className}`} fill="none">
      {k.dots.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={0.15} fill="currentColor" />)}
      <path d={k.d} pathLength={1} stroke="currentColor" strokeWidth={0.12} strokeLinecap="round" strokeDasharray="1.2 2" style={{ "--rest": drawn < 1 ? 1.2 - drawn : 0 } as React.CSSProperties} />
    </svg>
  );
}
