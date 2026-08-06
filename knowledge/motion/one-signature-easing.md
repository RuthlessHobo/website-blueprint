---
title: One signature easing curve for the whole site
area: motion
source: The Design System Blueprint (bundled reference, §8 + §10) — GRIGOLETTO
added: 2026-08-06
tags: [easing, motion, consistency, choreography]
confidence: high
---

## The rule

Pick one easing curve and move everything with it. Reveals, hovers, presses, page transitions — all on the same curve, with two duration bands (fast for UI, slow for entrances). Nothing bounces.

## Why it works

Easing is the physics of your interface. Different curves imply different materials — a bouncy spring and a sharp expo-out feel like they belong to two different products, and a user encountering both in one page reads the page as assembled rather than designed. They can't articulate it; they just don't trust it.

One curve creates the sense that a single hand is controlling the page. `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) works for almost everything because it starts fast and settles slowly — motion feels responsive to input but arrives gently.

## How to apply

```css
@theme {
  --ease-signature: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-ui: 400ms; /* hovers, presses, state changes */
  --duration-entrance: 1200ms; /* reveals, page-load choreography */
}
```

In JS, restate it once and import it everywhere — never inline a curve at a call site:

```ts
export const EASE_SIGNATURE = [0.16, 1, 0.3, 1] as const;
```

Then audit by grepping for stray curves:

```bash
grep -rnE 'cubic-bezier|ease-in-out|"spring"|type: *"spring"' app components
```

Anything that hit should be replaced with the token — or justified in writing.

## When it does not apply

- **Physical/direct-manipulation gestures** — drag, swipe, pull-to-refresh. These need spring physics with velocity carry-over, because the user's finger *is* the input. A fixed-duration curve feels dead here.
- **Looping ambient animation** (a gradient drift, a marquee) wants `linear`, not an ease — an ease makes a loop visibly stutter at the seam.
- **Genuinely playful brands.** If bounce is the personality, then bounce is the signature curve — the rule is *one* curve, not *this* curve.
