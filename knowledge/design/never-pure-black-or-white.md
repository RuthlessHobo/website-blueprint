---
title: Never use pure black or pure white
area: design
source: The Design System Blueprint (bundled reference, §3 + §10) — GRIGOLETTO
added: 2026-08-06
tags: [color, canvas, ink, contrast]
confidence: high
---

## The rule

The canvas is a warm off-white (`#FAFAF8`) or a true dark (`#0E0F12`), never `#FFFFFF`. Text is a softened near-black with a trace of blue-grey (`#16181D`), never `#000000`.

## Why it works

Pure `#FFFFFF` next to pure `#000000` is the highest-contrast pair a screen can produce, and on an emissive display that reads as harsh rather than crisp — the eye fatigues and the page feels cheap. Warming the canvas by a few points and softening the ink drops the contrast into a comfortable band while staying far above WCAG minimums. It is the single cheapest change that makes a page read as "considered" before a word is processed.

It also signals intent: pure black and pure white are the *defaults*. Any deviation proves someone made a decision.

## How to apply

```css
@theme {
  --color-paper: #fafaf8; /* warm off-white */
  --color-ink: #16181d; /* near-black, slight blue-grey */
}
```

Check contrast after softening — `#16181D` on `#FAFAF8` is roughly 15:1, still far past the WCAG AA 4.5:1 threshold for body text. You have a lot of room before this becomes an accessibility problem.

## When it does not apply

- **Pure white for text on dark surfaces** is usually fine and often preferred — the harshness problem is about large emissive areas, and a headline is not a large area. Even then, `--color-paper` reads better than `#FFF`.
- **High-contrast accessibility modes** — if the user has requested `prefers-contrast: more`, get out of the way and let contrast go to maximum.
- **Print stylesheets** — paper is already off-white; a warm canvas double-dips and muddies.
