---
title: Reduced-motion is a ship blocker, not a nice-to-have
area: motion
source: WCAG 2.1 SC 2.3.3 (Animation from Interactions) + MDN prefers-reduced-motion
url: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
added: 2026-08-06
tags: [motion, accessibility, a11y, vestibular]
confidence: high
---

## The rule

Every animated component needs a `prefers-reduced-motion: reduce` path. No exceptions, and it ships in the same commit as the animation — not "later".

## Why it works

Vestibular disorders are common — large parallax moves, scroll-jacking, and sweeping zooms can trigger genuine nausea, dizziness, and migraine in a meaningful fraction of users. This isn't a preference setting like dark mode; for some people it's the difference between using the site and closing the tab with a headache.

The user has already told the OS. Respecting it costs four lines.

## How to apply

A global CSS floor, so nothing can slip through:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

That handles CSS. JS-driven animation ignores it, so components need the hook too — and the reduced path should render the **final** state, not the initial one, or content disappears:

```tsx
const reduced = useReducedMotion();
if (reduced) return <div className={className}>{children}</div>;
```

Test it for real: macOS → System Settings → Accessibility → Display → Reduce Motion. Then reload and confirm every section is still *visible* and readable.

## When it does not apply

It always applies. The only nuance is **what** "reduced" means:

- Reduced does not have to mean *none*. A cross-fade with no positional movement is usually fine and often better than a hard cut — it's the large-area translation, parallax, and zoom that cause problems.
- Animation that conveys essential information (a loading spinner, a progress bar) should be simplified, not removed. Removing it leaves the user with no feedback at all.
