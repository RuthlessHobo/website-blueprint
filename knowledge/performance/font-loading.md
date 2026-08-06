---
title: Self-host or preload fonts, and always set a fallback
area: performance
source: web.dev font best practices + Next.js next/font documentation
url: https://web.dev/articles/font-best-practices
added: 2026-08-06
tags: [fonts, lcp, fout, foit, typography, performance]
confidence: high
---

## The rule

Fonts are render-blocking for text. Self-host them, subset them, set `font-display: swap`, and always declare a system fallback in the stack.

## Why it works

A webfont loaded from a third-party origin costs a DNS lookup, a TLS handshake, and a download before a single headline paints. With the default `font-display: auto`, most browsers hide the text for up to 3 seconds waiting — that's **FOIT** (flash of invisible text), and since your hero headline is usually the Largest Contentful Paint element, it directly inflates your LCP score.

`swap` trades FOIT for **FOUT** (flash of unstyled text): the fallback renders immediately, then swaps. Text is readable the whole time, which is what actually matters to a user.

Self-hosting removes the extra origin entirely, and it's also why third-party font CDNs are no longer a caching win — browsers partition their HTTP cache per-site now, so a "shared" Google Fonts file isn't shared with anyone.

## How to apply

`next/font/google` self-hosts at build time — the files are served from your own origin, no runtime request to Google:

```tsx
const display = Fraunces({
  subsets: ["latin"], // subset — don't ship Cyrillic you'll never render
  variable: "--font-display-src",
  display: "swap",
});
```

Then always chain a real fallback in the token, never leave it bare:

```css
--font-display: var(--font-display-src), Georgia, serif;
--font-body: var(--font-body-src), system-ui, sans-serif;
```

Pick a fallback with similar metrics to reduce the visible reflow during swap — a serif fallback for a serif display face, `system-ui` for a geometric sans.

Two families is the budget (blueprint §4). Each additional weight is another file; prefer a variable font over loading 400/500/600/700 separately.

## When it does not apply

- **`font-display: optional`** is better for body text on sites where layout stability outranks brand fidelity — the browser skips the swap entirely if the font isn't ready fast, so CLS is zero. The cost is that some visitors never see your typeface.
- **Icon fonts** should use `block`, not `swap` — a fallback glyph for an icon renders as a meaningless box or letter, which is worse than a brief blank. Better still: use SVG and skip the icon font.
