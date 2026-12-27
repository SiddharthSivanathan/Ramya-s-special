import type { ReactNode } from "react";
/** Remounts on navigation, giving every page change the same short fade. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
