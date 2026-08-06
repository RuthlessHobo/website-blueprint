# Token contract

Everything this site renders comes from [`app/tokens.css`](app/tokens.css). That file is the contract: **if it isn't a token, it doesn't ship.**

## The rule

A component may only reference already-defined tokens. If you are about to write a raw hex value, a raw pixel number, or a one-off shadow — stop. That means a token is missing, not that this component is a special case. Add the token, then use it.

## Build checklist

Copy this into the site's PR/issue. Check a box only when the decision is **locked**.

- [ ] **Canvas** — one background, warm off-white or true dark, never `#FFFFFF`
- [ ] **Ink** — one primary text color, a softened near-black, never `#000000`
- [ ] **One accent + variants** — hover / pressed / subtle tints defined; rationed for moments
- [ ] **Greys** — a small neutral ramp for borders, muted text, surfaces
- [ ] **Spacing scale** — one 8-point scale (8/16/24/32/48/64); nothing in between
- [ ] **Two fonts** — one display + one body, each with a defined job
- [ ] **Type scale** — a fixed set of sizes and weights, no ad-hoc values
- [ ] **Radii family** — one set (8/12/16/24 + 999 pill), applied by role
- [ ] **Shadow set** — a finite depth vocabulary (sm/md/lg + one optional glow)
- [ ] **Core components** — CTA, chip, card, input, header/nav — all from tokens, all states defined
- [ ] **Signature easing** — one curve, two duration bands, reduced-motion fallback
- [ ] **Tokens documented** — every value named in `app/tokens.css`

## Token → utility mapping

Tailwind v4's `@theme` makes every token available two ways at once. There is no `tailwind.config.js` in this project, by design — a second config file is a second source of truth waiting to drift.

| Token in `tokens.css` | Utility class          | CSS variable              |
| --------------------- | ---------------------- | ------------------------- |
| `--color-accent`      | `bg-accent`            | `var(--color-accent)`     |
| `--radius-xl`         | `rounded-xl`           | `var(--radius-xl)`        |
| `--shadow-md`         | `shadow-md`            | `var(--shadow-md)`        |
| `--font-display`      | `font-display`         | `var(--font-display)`     |
| `--text-h1`           | `text-h1`              | `var(--text-h1)`          |
| `--ease-signature`    | `ease-signature`       | `var(--ease-signature)`   |
| `--duration-ui`       | `duration-(--duration-ui)` | `var(--duration-ui)`  |
| `--spacing: 8px`      | `p-1` `p-2` `p-3` …    | —                         |

## The one gap to watch

`--spacing: 8px` generates the **whole** numeric scale, so `p-5` (40px) and `p-7` (56px) are technically valid even though they are off-blueprint. Use only `1 2 3 4 6 8`. Nothing enforces this but you — grep for it in review:

```bash
grep -rnE '\b(p|m|gap|space-[xy])-(5|7|9|10|11)\b' app components
```

## Two-place values

`lib/motion.ts` restates the easing curve and durations because JS cannot read CSS custom properties at module scope. It is the **only** intentional duplication in the project. Change the curve in one file and you must change it in the other.
