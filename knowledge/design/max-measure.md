---
title: Set a max measure on body text
area: design
source: Established typographic practice — Bringhurst, *The Elements of Typographic Style*
added: 2026-08-06
tags: [typography, readability, layout, measure]
confidence: high
---

## The rule

Body copy gets a maximum line length of roughly 45–75 characters. Never let a paragraph span the full width of a wide container.

## Why it works

Reading is a sequence of saccades ending in a **return sweep** — the jump back to the start of the next line. The longer the line, the more horizontal distance that sweep covers, and the higher the chance of landing on the wrong line. Readers lose their place, re-read, and comprehension drops without them being able to say why.

Too short is also bad: under ~45 characters the sweep happens so often that rhythm breaks and the eye never settles.

## How to apply

Use the `ch` unit — it's defined against the font's `0` width, so it tracks the actual measure rather than approximating it:

```tsx
<p className="max-w-[65ch] text-body">…</p>
```

For headlines, the comfortable range is tighter — 16–24 characters reads as deliberate and poster-like:

```tsx
<h1 className="max-w-[18ch] font-display text-display">…</h1>
```

A wide section container and a narrow measure are not in conflict — constrain the *paragraph*, not the section.

## When it does not apply

- **Single-line UI text** — labels, buttons, nav items, table cells. There's no return sweep, so there's no problem to solve.
- **Deliberately full-bleed editorial statements**, one line of large type spanning the viewport. That's a poster, not a paragraph.
- **CJK scripts**, where character density per line is completely different and the 45–75 range doesn't transfer. Measure in `em` and test with real content.
