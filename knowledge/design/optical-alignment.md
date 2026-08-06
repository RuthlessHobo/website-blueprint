---
title: Optical alignment beats mathematical alignment
area: design
source: General interface craft practice — seeded, not yet traced to a primary source
added: 2026-08-06
tags: [spacing, icons, buttons, typography]
confidence: medium
---

## The rule

Glyphs and icons frequently need 1–2px of manual offset to *look* centered, because a character's bounding box rarely matches its visual mass. Trust the eye over the number.

## Why it works

The eye reads ink, not boxes. A right-pointing arrow `→` has its visual weight in the stem and almost none at the tip, so centering it by bounding box makes it read as sitting too far left. The same applies to a play triangle in a circular button (needs ~1px right), quotation marks at the start of a pull quote (need to hang into the margin), and capital letters against round ones.

Typographers have compensated for this for centuries — it's why optical kerning exists.

## How to apply

Nudge with `transform`, never by changing padding. Padding lives on the 8-point scale and has to stay there; a transform is a rendering correction that doesn't touch layout.

```tsx
<span aria-hidden className="translate-x-px">
  →
</span>
```

For a play icon in a round button, `translate-x-[1px]` is usually enough. Verify by screenshotting and squinting — if you can't tell it's off at a glance, it isn't.

## When it does not apply

- **Symmetrical glyphs** — a dot, a plus, a circle, an X. These are already optically centered; nudging makes them wrong.
- **Body text and layout blocks.** This is a glyph-scale correction. Do not start hand-nudging sections; that's how a spacing scale dies.
- **Anything where you can't articulate which direction the weight sits.** If you're guessing, leave it mathematically centered — a consistent small error beats an inconsistent correction.
