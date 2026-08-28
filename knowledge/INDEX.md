# Knowledge index

Grep this file first. One line per note; the hook after the em-dash should be enough to decide whether to open it.

Format and rules for adding: [`docs/adding-knowledge.md`](../docs/adding-knowledge.md). Template: [`_template.md`](_template.md).

---

## Design

_Color, type, spacing, layout, hierarchy._

- [Never use pure black or pure white](design/never-pure-black-or-white.md) — softened ink on warm paper is the cheapest premium signal there is
- [Ration the accent color](design/ration-the-accent.md) — a second accent halves the power of the first
- [Optical alignment beats mathematical alignment](design/optical-alignment.md) — icons in buttons need 1–2px of manual offset to look centered
- [Set a max measure on body text](design/max-measure.md) — 45–75 characters per line; beyond that comprehension drops
- [Force lining figures on numbers that matter](design/lining-figures-for-numbers-that-matter.md) — display serifs default to old-style figures and quietly render "10% off" as "ıo% off"

## Motion

_Easing, choreography, scroll behaviour, reduced-motion._

- [One signature easing curve for the whole site](motion/one-signature-easing.md) — expo-out on everything reads as one hand controlling the page
- [Animate transform and opacity only](motion/transform-and-opacity-only.md) — anything else hits layout or paint and drops frames
- [Reduced-motion is a ship blocker, not a nice-to-have](motion/reduced-motion-is-mandatory.md) — vestibular disorders are common and the fix is four lines

## Craft

_Component patterns, states, accessibility, forms._

- [Define all five states before shipping a component](craft/all-five-states.md) — default, hover, focus-visible, active, disabled — plus loading and empty where they apply
- [Never remove focus outlines — replace them](craft/focus-visible-not-outline-none.md) — `outline: none` without a replacement locks out keyboard users
- [Scroll reveals need a no-JavaScript path](craft/scroll-reveals-need-a-noscript-path.md) — `whileInView` bakes opacity:0 into the SSR HTML, so a failed bundle ships a blank page

## Performance

_Core Web Vitals, images, fonts, bundle discipline._

- [Reserve space for every image before it loads](performance/reserve-image-space.md) — unsized media is the #1 cause of bad CLS
- [Self-host or preload fonts, and always set a fallback](performance/font-loading.md) — invisible text during load is a real LCP penalty

## SEO

_Metadata, structured data, crawlability._

- [Every page needs a unique title and description](seo/unique-metadata.md) — templated duplicates get collapsed in search results
