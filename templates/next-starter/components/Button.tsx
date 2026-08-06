"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { DUR_UI, EASE_SIGNATURE } from "@/lib/motion";

/**
 * The ink-pill CTA (blueprint §10) — ink background, uppercase label with
 * +tracking, xl radius, an accent arrow, and a quiet scale(0.97) press.
 * Memorable because it is restrained.
 *
 * Built entirely from tokens. No raw values live in this file.
 */
export function Button({
  children,
  variant = "primary",
  arrow = true,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  children: ReactNode;
  variant?: "primary" | "ghost";
  arrow?: boolean;
}) {
  const reduced = useReducedMotion();

  const base =
    "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-label font-medium uppercase tracking-[0.09em] transition-colors";

  const variants = {
    primary: "bg-ink text-paper hover:bg-accent",
    ghost: "border border-hairline text-ink hover:bg-accent-subtle",
  } as const;

  return (
    <motion.button
      whileTap={reduced ? undefined : { scale: 0.97 }}
      transition={{ duration: DUR_UI, ease: EASE_SIGNATURE }}
      className={`${base} ${variants[variant]} ${className}`}
      style={{ transitionDuration: "var(--duration-ui)" }}
      {...(props as ComponentProps<typeof motion.button>)}
    >
      {children}
      {arrow && (
        <span aria-hidden className="text-accent">
          →
        </span>
      )}
    </motion.button>
  );
}
