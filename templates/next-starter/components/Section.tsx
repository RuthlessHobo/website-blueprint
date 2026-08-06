import type { ReactNode } from "react";

/**
 * Page rhythm lives here, not scattered across sections.
 * Vertical space comes off the 8-point scale only.
 */
export function Section({
  children,
  dark = false,
  className = "",
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <section
      className={`${dark ? "bg-surface-dark text-paper" : ""} px-3 py-8 ${className}`}
    >
      <div className="mx-auto w-full max-w-(--container-page)">{children}</div>
    </section>
  );
}
