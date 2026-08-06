/**
 * Motion constants (blueprint §8).
 *
 * One signature easing curve. Two duration bands. That is the whole vocabulary.
 * These mirror --ease-signature / --duration-ui / --duration-entrance in
 * tokens.css — JS cannot read CSS custom properties at module scope, so this is
 * the one place the values are restated. If you change the curve, change it in
 * BOTH files, or motion and CSS transitions will drift apart.
 */

/** cubic-bezier(0.16, 1, 0.3, 1) — expo-out. Nothing bounces. */
export const EASE_SIGNATURE = [0.16, 1, 0.3, 1] as const;

/** Hovers, presses, state changes. */
export const DUR_UI = 0.4;

/** Reveals and page-load choreography. */
export const DUR_ENTRANCE = 1.2;

/** The house reveal: fade in and rise 32px. */
export const revealVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
} as const;

/** Stagger for a list of children under one reveal. */
export const staggerParent = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
} as const;
