---
title: Animate transform and opacity only
area: motion
source: Browser rendering pipeline — web.dev "Stick to compositor-only properties"
url: https://web.dev/articles/animations-guide
added: 2026-08-06
tags: [motion, performance, jank, compositor]
confidence: high
---

## The rule

Animate `transform` and `opacity`. Animating anything else — `width`, `height`, `top`, `left`, `margin`, `box-shadow`, `filter`, `background-color` — should be a deliberate, justified exception.

## Why it works

The browser's rendering pipeline runs **layout → paint → composite**. `transform` and `opacity` are handled entirely by the compositor, on the GPU, off the main thread. Animating them costs almost nothing and survives a busy main thread.

Animating `width` or `top` forces **layout** on every frame — the browser recalculates the geometry of that element and potentially everything around it, 60 times a second, on the main thread, competing with your JavaScript. Animating `box-shadow` or `background-color` forces **paint**, which is cheaper than layout but still main-thread.

This is why an animation that's smooth on your M-series Mac stutters on a mid-range Android: you were never testing the thing that breaks.

## How to apply

Replace the property with its transform equivalent:

| Instead of animating | Animate                            |
| -------------------- | ---------------------------------- |
| `top` / `left`       | `transform: translate()`           |
| `width` / `height`   | `transform: scale()`               |
| `box-shadow`         | opacity of a stacked pseudo-element carrying the larger shadow |
| `background-color`   | opacity of an overlay layer        |

```tsx
// the house reveal — both compositor-only
const revealVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};
```

Verify in DevTools → Performance. Record the interaction and look for purple "Layout" bars during the animation. There should be none.

## When it does not apply

- **A one-shot transition on a small, isolated element** where layout cost is negligible and the transform workaround would add real complexity. Measure before assuming you need the workaround.
- **`box-shadow` hover on a resting card** is the classic accepted exception — it's a single paint on one element, triggered by intent, not a continuous animation. The double-pseudo-element trick is usually not worth it.
- **Entry/exit of elements that genuinely change document flow** — sometimes a height animation is the honest thing and `grid-template-rows: 0fr → 1fr` is the modern way to do it. It still costs layout; just do it knowingly.
