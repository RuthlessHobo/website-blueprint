# Site

Scaffolded from [website-blueprint](https://github.com/RuthlessHobo/website-blueprint).

Next.js 16 · React 19 · Tailwind v4 · Motion 13 · TypeScript

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # tsc --noEmit
```

## Before you write a component

Read [`TOKENS.md`](TOKENS.md). Lock the token set in [`app/tokens.css`](app/tokens.css) **before** generating any section — that is the whole method. Then build one section at a time (hero → features → pricing → testimonials → footer), reviewing each against the design before starting the next.

Motion goes on **last**, after the static sections are approved.

## Layout

```
app/tokens.css      ← the single source of truth. Start here.
app/globals.css     ← tailwind import + base layer + reduced-motion fallback
app/layout.tsx      ← the two font slots (display + body)
app/page.tsx        ← reference page; replace it
components/         ← Button, Card, Reveal, Section — all token-only
lib/motion.ts       ← the signature curve + two duration bands
```

## Deploy

Push to GitHub, import into Vercel (auto-detects Next.js), done. Custom domain: `A` record `76.76.21.21` for the root, `CNAME` `cname.vercel-dns.com` for `www`. Don't swap them.
