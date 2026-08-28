"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { DUR_UI, EASE_SIGNATURE } from "@/lib/motion";

/**
 * The house CTA (blueprint §10) — ink pill, uppercase label with tracking,
 * xl radius, an accent arrow, and a quiet scale(0.97) press. Memorable because
 * it is restrained.
 *
 * All five states are defined (knowledge/craft/all-five-states.md): rest,
 * hover, focus-visible (inherited from the one site-wide ring), active, and
 * disabled. Built entirely from tokens — no raw values live in this file.
 */

const BASE =
  "inline-flex items-center justify-center gap-1 rounded-xl px-3 py-2 text-label uppercase font-medium transition-[background-color,color,box-shadow,border-color] duration-(--duration-ui) ease-signature disabled:opacity-50 disabled:pointer-events-none";

const VARIANTS = {
  /** The one primary action per view. */
  primary: "bg-ink text-paper shadow-sm hover:bg-ink-soft hover:shadow-md",
  /** Secondary on the light canvas. */
  ghost: "border border-hairline text-ink hover:bg-accent-subtle",
  /** Secondary on the one dark surface — alpha hairline, never opaque grey. */
  ghostDark:
    "border border-hairline-dark text-paper hover:bg-hairline-dark",
  /** The single glowing moment. Use once per view, at the close. */
  glow: "bg-accent text-surface-dark shadow-glow hover:bg-accent-hover",
} as const;

type Variant = keyof typeof VARIANTS;

function Arrow() {
  /* Optically nudged: a right-pointing glyph looks off-centre when its
     bounding box is centred (knowledge/design/optical-alignment.md). */
  return (
    <span aria-hidden className="translate-y-px pl-1">
      →
    </span>
  );
}

export function Button({
  children,
  variant = "primary",
  arrow = true,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.button
      whileTap={reduced ? undefined : { scale: 0.97 }}
      transition={{ duration: DUR_UI, ease: EASE_SIGNATURE }}
      className={`${BASE} ${VARIANTS[variant]} ${className}`}
      {...(props as ComponentProps<typeof motion.button>)}
    >
      {children}
      {arrow && <Arrow />}
    </motion.button>
  );
}

/** Same pill, but a real anchor — for WhatsApp, mailto, tel and hash links. */
export function ButtonLink({
  children,
  href,
  variant = "primary",
  arrow = true,
  className = "",
  ...props
}: ComponentProps<"a"> & {
  children: ReactNode;
  href: string;
  variant?: Variant;
  arrow?: boolean;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.a
      href={href}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      transition={{ duration: DUR_UI, ease: EASE_SIGNATURE }}
      className={`${BASE} ${VARIANTS[variant]} ${className}`}
      {...(props as ComponentProps<typeof motion.a>)}
    >
      {children}
      {arrow && <Arrow />}
    </motion.a>
  );
}
