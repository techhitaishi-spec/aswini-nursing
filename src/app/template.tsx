import type { ReactNode } from "react";

/** Remounts on every navigation, so each page fades in quietly. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>;
}
