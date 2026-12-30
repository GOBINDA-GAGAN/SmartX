import type { ReactNode } from "react";
export function Card({ children }: { children: ReactNode }) {
  return <article className="learning-card">{children}</article>;
}
