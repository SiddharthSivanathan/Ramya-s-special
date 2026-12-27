import type { ReactNode } from "react";
import { Kolam } from "@/components/Kolam";

/** The woven edge of a silk saree: temple spires over a row of diamonds. Sits on chilli red. */
export function SareeBorder({ flip = false }: { flip?: boolean }) {
  return <div aria-hidden className={`saree-border ${flip ? "-scale-y-100" : ""}`} />;
}

/** A picture inside a temple arch, with a cream mat and one gold line. */
export function TempleArch({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-[400/520] ${className}`}>
      <span aria-hidden className="arch-mask absolute -inset-[0.7rem] bg-[#c98f2c]" />
      <span aria-hidden className="arch-mask absolute -inset-[0.55rem] bg-cream" />
      <div className="arch-mask relative size-full overflow-hidden bg-sand">{children}</div>
    </div>
  );
}

/** A picture framed the way Thanjavur paintings are: red border, gold beads, gold inner line. */
export function PaintingFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`painting-frame ${className}`}>
      <div className="relative size-full overflow-hidden border-2 border-[#dca63f] bg-sand">{children}</div>
    </div>
  );
}

/** A small kolam between two fine lines. */
export function KolamRule({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center justify-center gap-6 text-chilli ${className}`}>
      <span className="h-px w-[min(22vw,9rem)] bg-current opacity-35" />
      <Kolam cols={4} rows={3} className="w-16" />
      <span className="h-px w-[min(22vw,9rem)] bg-current opacity-35" />
    </div>
  );
}
