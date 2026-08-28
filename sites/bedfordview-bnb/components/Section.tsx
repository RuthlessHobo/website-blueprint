import type { ReactNode } from "react";

/**
 * Page rhythm lives here, not scattered across sections.
 * Vertical space comes off the 8-point scale only: 96px between major
 * sections on desktop, 64px on small screens.
 */
export function Section({
  children,
  id,
  tone = "paper",
  className = "",
  full = false,
}: {
  children: ReactNode;
  id?: string;
  /** paper = the canvas · sage = the alternating band · dark = the one deep surface */
  tone?: "paper" | "sage" | "dark";
  className?: string;
  /** Skip the inner max-width when the section bleeds to the edges. */
  full?: boolean;
}) {
  const tones = {
    paper: "",
    sage: "bg-sage",
    dark: "on-dark bg-surface-dark text-paper",
  } as const;

  return (
    <section
      id={id}
      className={`${tones[tone]} px-3 py-8 md:px-6 md:py-12 ${className}`}
    >
      {full ? (
        children
      ) : (
        <div className="mx-auto w-full max-w-(--container-page)">{children}</div>
      )}
    </section>
  );
}

/**
 * The uppercase eyebrow. The ONLY place uppercase is allowed alongside the
 * button label (blueprint §4 — casing is a role, not a decoration).
 */
export function Eyebrow({
  children,
  tone = "paper",
}: {
  children: ReactNode;
  tone?: "paper" | "dark";
}) {
  return (
    <p
      className={`text-label uppercase ${
        tone === "dark" ? "text-accent-hover" : "text-accent-deep"
      }`}
    >
      {children}
    </p>
  );
}

/** The section heading, in the display serif. */
export function SectionTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2 className={`mt-2 font-display text-h1 font-light ${className}`}>
      {children}
    </h2>
  );
}
