import type { ReactNode } from "react";
import type { StateKind } from "@/types/app";

export function StatePanel({
  kind,
  title,
  children,
}: {
  kind: StateKind;
  title: string;
  children: ReactNode;
}) {
  const role = kind === "error" ? "alert" : kind === "loading" ? "status" : undefined;
  return (
    <section
      className={`state-panel state-panel--${kind}`}
      aria-live={kind === "loading" ? "polite" : undefined}
      role={role}
    >
      <span className="state-panel__kind">{kind.replace("-", " ")}</span>
      <h2>{title}</h2>
      <div className="state-panel__body">{children}</div>
    </section>
  );
}
