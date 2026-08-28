"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { DUR_ENTRANCE, EASE_SIGNATURE, revealVariants } from "@/lib/motion";

/**
 * The house reveal — fade in and rise 32px on the signature curve.
 *
 * Honours prefers-reduced-motion by rendering the final state immediately
 * (blueprint §8). Use this instead of hand-rolling per-section animations, so
 * every entrance on the site moves with one hand.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      data-reveal
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={revealVariants}
      transition={{ duration: DUR_ENTRANCE, delay, ease: EASE_SIGNATURE }}
    >
      {children}
    </motion.div>
  );
}
