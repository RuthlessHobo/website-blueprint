# Tokens — Bedfordview B&B

Single source of truth: [`app/tokens.css`](app/tokens.css). Nothing else defines
a colour, a gap, a radius, a shadow or a curve.

**The rule:** a component may only reference tokens defined there. A raw hex, a
raw pixel value, or a one-off shadow means a token is missing — not that the
component is a special case.

## Where the values came from

The client's printed business card, read as a design system rather than copied
as a picture:

| On the card | Became | Why |
| --- | --- | --- |
| Sage watercolour wash | `--color-sage`, the alternating band | A surface, so it can carry sections without new colour |
| Engraved black "B" | `--color-ink` `#1b2620` | Near-black with a trace of botanical green, never `#000` |
| Gold divider rules | `--color-accent` `#a67c3d` | The ONE accent — rationed to links, the primary action, the focus ring, one glow |
| Coral and crimson roses | The arch, the botanical rule | Honoured as a **motif**, not a second accent (see below) |
| Script wordmark | Cormorant Garamond *italic* | A third font would break the two-family rule |

### Why the roses are not a colour

The florals are the most distinctive thing on the card, and the temptation was to
make the blush pink a second accent. A second accent halves the power of the
first (`knowledge/design/ration-the-accent.md`), and pink-plus-gold on sage tips
an upmarket guesthouse straight into twee. So the botanical half of the identity
lives in the **geometry** instead — the garden-door arch on the suite imagery
(`--radius-arch`) and the brass pip on the section rule (`.rule-botanical`).

## Contrast — verified, not assumed

Every text/surface pair clears WCAG AA (4.5:1). Measured, not eyeballed:

| Pair | Ratio |
| --- | --- |
| `ink` on `paper` | 14.95 |
| `ink-soft` on `paper` | 11.43 |
| `muted` on `paper` / `sage` / `paper-deep` | 5.53 / 4.72 / 5.03 |
| `accent-deep` on `paper` | 5.49 |
| `paper` on `surface-dark` | 15.86 |
| `accent-hover` on `surface-dark` | 5.87 |
| `muted-dark` on `surface-dark` | 6.81 |

Two consequences that are easy to get wrong later:

- **`--color-accent` is not a text colour on paper** (3.61:1). Accent *text* on
  the canvas uses `--color-accent-deep`; accent text on the dark surface uses
  `--color-accent-hover`. The rest colour is for fills, rules and icons.
- **Do not lighten `--color-muted`.** It is tuned to clear 4.5:1 on all three
  light surfaces at once, and `sage` is the tight one.

## Build checklist

- [x] **Canvas** — `--color-paper` warm ivory on a vertical gradient to `--color-paper-deep`; never `#FFFFFF`
- [x] **Ink** — `--color-ink` `#1b2620`, a softened near-black; never `#000000`
- [x] **One accent + variants** — brass, with `hover` / `deep` / `subtle`; rationed to moments
- [x] **Greys** — `muted`, `muted-dark`, `hairline`, `hairline-dark`
- [x] **Spacing scale** — one 8-point scale (`--spacing: 8px`); 8/16/24/32/48/64/96/128, nothing between
- [x] **Two fonts** — Cormorant Garamond (display) + Inter (body), each with one job
- [x] **Type scale** — fixed, fluid via `clamp()`; no ad-hoc sizes
- [x] **Radii family** — 8/12/16/24 + pill, plus `--radius-arch` built off the same family
- [x] **Shadow set** — `sm` / `md` / `lg` + one `glow`, all tinted toward the ink
- [x] **Core components** — Button, Figure, Section, Card, Reveal — all token-only, all five states defined
- [x] **Signature easing** — `cubic-bezier(0.16, 1, 0.3, 1)`, two duration bands, reduced-motion path
- [x] **Tokens documented** — every value named in `app/tokens.css`

## Audits that must stay clean

```bash
# Off-scale spacing
grep -rnE '\b(p|m|gap|space-[xy]|px|py|mt|mb|pt|pb)-(5|7|9|10|11|13|14|15)\b' app components

# Raw hex or raw pixel values outside tokens.css
grep -rnE '#[0-9a-fA-F]{3,8}\b|\[[0-9]+px\]' app components lib --include=*.tsx --include=*.ts
```

## The one intentional duplication

`lib/motion.ts` restates the easing curve and both durations, because JavaScript
cannot read CSS custom properties at module scope. Change the curve in
`tokens.css` and you must change it there too — or CSS transitions and Motion
animations will drift apart. Do not add a third place.
