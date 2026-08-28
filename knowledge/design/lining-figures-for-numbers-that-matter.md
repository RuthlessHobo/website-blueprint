---
title: Force lining figures on any number a user has to act on
area: design
source: Bedfordview B&B build — Cormorant Garamond priced "10% off" as "ıo% off"
url: https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric
added: 2026-08-28
tags: [typography, serif, numerals, pricing, legibility]
confidence: high
---

## The rule

Most elegant display serifs ship **old-style (text) figures** by default, where
1, 2 and 0 sit at x-height and 3, 4, 5, 7 and 9 descend. Set
`font-variant-numeric: lining-nums` on the display face wherever it renders a
price, a percentage, a phone number, a date, or a duration.

## Why it works

Old-style figures are designed to sit *inside running prose* without shouting —
that is exactly what makes them wrong for a number the reader has to extract and
act on. At display size the x-height "1" is nearly indistinguishable from a
lowercase "ı", so `R1 150` reads as `Rı ı5o` and `10% off` reads as `ıo% off`.
The reader does not consciously notice the figure style; they just find the price
slightly hard to trust, which is the one thing a price must never be.

Lining figures are all cap-height and uniform width, so they read as a quantity
at a glance. The serif keeps its personality everywhere else.

## How to apply

One rule, on the display face, rather than a utility scattered across every
component that happens to contain a digit:

```css
@layer components {
  .font-display {
    font-variant-numeric: lining-nums;
  }
}
```

Check the font actually carries the feature — variable Google fonts usually do,
but a stripped subset may not. Render `R1 150` and `10%` at hero size and look
at the ones and zeros before you decide it worked.

## When it does not apply

- **Running editorial prose in the display face** — a date inside a pull-quote or
  a "since 1994" mark genuinely reads better in old-style figures. Scope the rule
  off those if the site has them.
- **Body sans faces.** Inter and its peers default to lining figures already;
  the rule is a no-op there and adding it just implies a problem that isn't real.
- **Tabular data.** There you want `tabular-nums` as well, so columns of figures
  align on the decimal — `lining-nums` alone still leaves proportional widths.
