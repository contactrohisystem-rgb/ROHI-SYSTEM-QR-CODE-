import type { ReactNode } from "react";

type Tone = "demo" | "info" | "success" | "warning" | "danger";
export function StatusBadge({ children, tone = "info" }: { children: ReactNode; tone?: Tone }) {
  return <span className={`status-badge status-badge--${tone}`}>{children}</span>;
}
