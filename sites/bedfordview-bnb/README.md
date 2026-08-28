# Bedfordview B&B — demo site

A demo/mockup marketing site for **Bedfordview B&B — Entire One-Bedroom
Clusters**, a self-catering guesthouse in Bedfordview, Johannesburg.

Built from `website-blueprint` (Path B — written brief, no Figma file), on
Next.js 16 + Tailwind v4 + Motion 13.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # must pass before any commit
npm run typecheck
```

---

## ⚠️ Read this before showing it to anyone

This is a **mockup**. A dismissible ribbon on the page says so, and it should
stay there until the items below are resolved.

| What | Status |
| --- | --- |
| Contact details (email, both numbers) | ✅ Real — taken from the printed business card |
| Suburb, positioning, location claims | ✅ Real, but drive times are estimates |
| **All photography and the hero video** | ❌ **AI-generated placeholders.** Not the property |
| **Guest reviews** | ❌ **Invented samples**, labelled as such on the page |
| Rates, suite names, sizes, policies | ❌ Plausible placeholders — every one marked `TODO(client)` in `lib/content.ts` |
| Instagram / Facebook URLs | ❌ Placeholder links |
| Street address, geo coordinates | ❌ Missing from the structured data |

**The reviews are the one that actually matters.** Publishing invented
testimonials as if they were real guests is misrepresentation, not placeholder
copy. Replace them with genuine Google or Booking.com reviews before launch, or
delete the section — do not ship it as-is.

The photography is second. Authentic photos of the real suites are the single
biggest trust signal a B&B website has; generic imagery is the fastest way to
lose a booking. These placeholders exist to prove the layout and set the tone,
nothing more.

Everything a client needs to confirm lives in one file:

```bash
grep -n "TODO(client)" lib/content.ts components/StructuredData.tsx
```

---

## Media

Placeholder media is referenced from the generator's CDN so the project runs
with nothing to download. Before launch, localise it:

```bash
./scripts/fetch-media.sh                    # → public/media/
NEXT_PUBLIC_MEDIA_BASE=/media/ npm run build
```

Then delete `images.remotePatterns` from `next.config.ts`.

To drop in **real** photography, save it into `public/media/` under the `local`
filenames listed in `lib/media.ts`, set `NEXT_PUBLIC_MEDIA_BASE=/media/`, and
rewrite each `alt` string in that same manifest. Nothing else changes.

---

## What was built, against the ~R15k budget

Scoped as a **single-page marketing site with direct-enquiry conversion** —
which is the right shape at this budget and, for a three-suite guesthouse, very
likely the right shape at any budget.

**In scope, and done:**

- Full token-based design system derived from the client's own branding, with
  contrast verified against WCAG AA
- Ten sections: hero (with ambient video), the house, three suites, amenities,
  gallery, location, rates, reviews, FAQ, enquiry, footer
- Conversion path straight to WhatsApp and phone — the channels the owners
  actually answer — with per-suite prefilled enquiry messages
- Responsive from 390px up, no horizontal overflow at any breakpoint
- Accessibility: AA contrast throughout, one visible focus ring, keyboard-
  operable FAQ, full `prefers-reduced-motion` path, no-JS fallback
- SEO: unique metadata, Open Graph, and `BedAndBreakfast` JSON-LD
- Twelve placeholder photographs and one ambient hero video

**Deliberately not in scope** — each is a real phase-two conversation, not an
oversight:

- **A live booking engine** (Nightsbridge, Lodgify, ResNexus…). Industry advice
  is blunt that "contact for availability" costs bookings versus real-time
  availability — but a booking engine is a monthly subscription and an
  integration, not an afternoon. The WhatsApp path is the honest interim.
- **A contact form.** A form that lands in a spam folder is worse than no form;
  a small B&B answers WhatsApp in minutes. Revisit alongside the booking engine.
- An embedded map (needs the street address and a Maps API key)
- A CMS — content is in `lib/content.ts`, which the owners can edit directly or
  which takes about a day to move behind a CMS
- Multiple pages, a blog, or a "things to do in Bedfordview" area guide
- Real photography — **budget for a half-day shoot**; it will do more for
  bookings than any further development

---

## Structure

```
app/
  tokens.css      the single source of truth — read TOKENS.md first
  globals.css     base layer + the grain and botanical-rule components
  layout.tsx      fonts, metadata, the no-JS reveal fallback
  page.tsx        section order, nothing else
components/       one file per section, plus Button / Figure / Section / Reveal
lib/
  content.ts      ALL copy, rates, FAQs and contact details
  media.ts        the image manifest — filenames, dimensions, alt text
  motion.ts       the easing curve, restated for JS (see TOKENS.md)
scripts/
  fetch-media.sh  localise the placeholder media
```

## Deploying

Every route is prerendered, so this deploys as a plain static site — no server,
no runtime, free tier everywhere.

```bash
npm run build:static     # → out/
```

### Cloudflare Pages (recommended)

**Via the dashboard, connected to GitHub** — Workers & Pages → Create → Pages →
Connect to Git → pick this repo, then:

| Setting | Value |
| --- | --- |
| Production branch | your branch |
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build:static` |
| Build output directory | `out` |
| Root directory | `sites/bedfordview-bnb` |

The root directory is the one people miss — this project is a subdirectory of a
larger repo, and without it the build runs in the wrong place and fails.

`.node-version` pins the toolchain, and `public/_headers` sets caching and
security headers, so there is nothing else to configure.

**Or from your machine:**

```bash
npm run build:static
npx wrangler pages deploy out --project-name bedfordview-bnb
```

### Custom domain

Add `bedfordviewbandb.com` under the Pages project's **Custom domains** tab. If
the domain is already on Cloudflare, DNS is written for you; if not, Cloudflare
gives you the CNAME to add at the current registrar.

### A note on images after launch

Static export turns off Next's image optimiser (`images.unoptimized`). That
costs nothing while the photography is remote placeholder media, but once real
photographs are in `public/media/` you should either pre-size them before
committing, or drop the static export and deploy through
`@opennextjs/cloudflare` so the optimiser runs. Full-resolution originals served
unoptimised will hurt on a South African mobile connection.
