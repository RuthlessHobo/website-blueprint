---
title: Every page needs a unique title and description
area: seo
source: Google Search Central — title links and snippets documentation
url: https://developers.google.com/search/docs/appearance/title-link
added: 2026-08-06
tags: [metadata, title, description, og, indexing]
confidence: high
---

## The rule

Every route gets its own `<title>` and meta description. Templated duplicates across pages get collapsed or rewritten by search engines, and the site loses control of how it appears.

## Why it works

The title is the strongest on-page relevance signal there is, and it's also the clickable line in the results page — so it's doing double duty as ranking input and as ad copy. When twenty pages share one title, the engine can't tell them apart and typically picks its own text from the page body, which is usually worse than what you'd have written.

Descriptions don't affect ranking directly, but they affect click-through, which does.

## How to apply

In the Next.js App Router, set a template once in the root layout and override per page:

```tsx
// app/layout.tsx
export const metadata: Metadata = {
  title: { default: "Acme — …", template: "%s · Acme" },
  description: "…",
  metadataBase: new URL("https://acme.com"),
};

// app/pricing/page.tsx
export const metadata: Metadata = {
  title: "Pricing", // renders as "Pricing · Acme"
  description: "…", // write a real one, don't inherit
};
```

Rules of thumb: titles ~50–60 characters before truncation, descriptions ~150–160. Front-load the distinctive words — the brand suffix goes last, because that's the part everyone can already guess.

`metadataBase` matters more than it looks: without it, Open Graph image URLs resolve as relative paths and social previews break silently in production.

## When it does not apply

- **Paginated and filtered listing pages** legitimately share a base title — differentiate with the page number or filter (`"Blog — Page 2"`) rather than inventing unique copy for each.
- **Pages marked `noindex`** (thank-you pages, internal tools) don't need optimized metadata; they need the `robots` directive set correctly instead.
- **Descriptions are optional.** A genuinely good auto-extracted snippet beats a bad hand-written one — but don't ship a *duplicated* one.
