---
title: Ration the accent color
area: design
source: The Design System Blueprint (bundled reference, §3 + §10) — GRIGOLETTO
added: 2026-08-06
tags: [color, accent, hierarchy, cta]
confidence: high
---

## The rule

One accent color, appearing only where it earns attention: the CTA's arrow, a chip's hover fill, a focus ring, one hero moment. A second accent halves the power of the first.

## Why it works

Accent color is a **scarcity signal**, not a decorative one. The eye is drawn to the rarest chromatic event on the page. If the accent appears twelve times, no single instance is a signal — the page has an accent-colored *texture* instead of an accent, and the user has to read everything to find the action.

This is also why "brand color everywhere" reads as amateur: it converts a pointing device into wallpaper.

## How to apply

Define one accent plus its state variants — not a second accent:

```css
@theme {
  --color-accent: #2f6fed;
  --color-accent-hover: #2560d8;
  --color-accent-subtle: #eaf0fe; /* ~8% tint, for fills only */
}
```

Then audit: count accent instances in a full-page screenshot. If it's more than about five above the fold, cut. Ask of each one — *does this element need to win attention?* If no, it's ink or muted.

A good discipline: the primary CTA background is **ink**, and the accent is only the arrow inside it. The button still dominates by mass; the accent just points.

## When it does not apply

- **Data visualization** genuinely needs a categorical palette. That's a separate scale with its own rules — don't derive it from the accent, and don't let it leak back into the UI.
- **Status colors** (error / warning / success) are semantic, not decorative, and are exempt from the count. They're rare by nature.
- **Brands whose entire identity is a color field** (think a single-hue fashion site) — there the color *is* the canvas, not the accent. Then you need a different accent, or none at all, and hierarchy comes from type and space.
