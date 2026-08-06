---
title: Reserve space for every image before it loads
area: performance
source: Core Web Vitals — Cumulative Layout Shift (web.dev)
url: https://web.dev/articles/cls
added: 2026-08-06
tags: [cls, images, layout-shift, core-web-vitals]
confidence: high
---

## The rule

Every image, video, iframe, and ad slot needs its dimensions or aspect ratio declared before it loads. Unsized media is the single biggest cause of bad CLS.

## Why it works

An image with no declared size occupies zero height until it downloads. Everything below it sits higher than its final position, then jumps down when the image arrives. That jump is Cumulative Layout Shift — it's a ranked Core Web Vital, and more importantly it's the thing that makes users tap the wrong button because the page moved under their thumb.

The fix works because the browser can compute the box from `width`/`height` attributes *before* a single byte of image data arrives, and reserve exactly the right space.

## How to apply

In Next.js, `next/image` handles this for you **if** you give it dimensions — local imports carry them automatically:

```tsx
import hero from "@/public/hero.jpg";

<Image src={hero} alt="…" placeholder="blur" />;
```

For remote images you must supply them:

```tsx
<Image src="https://…/hero.jpg" alt="…" width={1600} height={900} />
```

For raw `<img>`, the width/height attributes are enough — modern browsers derive the aspect ratio from them and the CSS `max-width: 100%; height: auto` still works:

```html
<img src="hero.jpg" width="1600" height="900" alt="…" />
```

When the ratio is known but the pixels aren't, use `aspect-ratio`:

```tsx
<div className="aspect-video w-full bg-hairline">…</div>
```

Measure it in Lighthouse or DevTools → Performance → Layout Shift regions. Target CLS below 0.1.

## When it does not apply

- **Content that shifts in response to user interaction** within 500ms of the input — expanding an accordion, opening a menu — is excluded from CLS by definition. Don't contort those.
- **Genuinely unknown-dimension user content** (an arbitrary uploaded image) still needs a reserved container with a default ratio and `object-fit: cover`. "Unknown" is a reason to pick a ratio, not to skip reserving.
