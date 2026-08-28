---
title: Scroll reveals must have a no-JavaScript path, or the page ships blank
area: craft
source: Bedfordview B&B build — Motion `whileInView` served opacity:0 in the SSR HTML
url: https://motion.dev/docs/react-scroll-animations
added: 2026-08-28
tags: [motion, progressive-enhancement, ssr, accessibility, a11y]
confidence: high
---

## The rule

A scroll-triggered reveal renders its **hidden** state into the server HTML. If
JavaScript never runs, it never animates, and the visitor gets a blank page. Ship
a `<noscript>` rule that forces the revealed state, in the same commit as the
reveal.

## Why it works

`whileInView` is hydration-dependent twice over: it needs React to hydrate *and*
an IntersectionObserver to fire. The `initial` state, though, is baked into the
static HTML at build time — so `initial={{ opacity: 0 }}` means the prerendered
document genuinely contains invisible content.

Crawlers are fine (the text is in the DOM and Google executes JS), which is
exactly why this ships unnoticed: it looks perfect in every test that runs a
browser. The people it breaks are real ones — a failed bundle on hotel Wi-Fi, a
corporate proxy stripping scripts, a locked-down browser, an old device that
timed out. They see a header, a footer, and nothing in between.

## How to apply

Tag the animated wrapper with a data attribute, then undo it for the no-JS case
in `<head>` — `<noscript>` styles only apply when scripting is off, so this costs
scripted visitors nothing:

```tsx
<motion.div data-reveal initial="hidden" whileInView="visible" />
```

```tsx
<noscript>
  <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
</noscript>
```

Verify it properly — disable JavaScript in DevTools (Command Palette → "Disable
JavaScript"), reload, and scroll the whole page. Every section must be readable.

## When it does not apply

- **Reveals on content that is decorative or duplicated elsewhere** — an ambient
  background flourish can stay hidden without JS.
- **Genuinely interactive content** that is meaningless without JS anyway (a live
  chart, a filterable list). There the fix is a real fallback, not a visibility
  override.
- **Reduced-motion**, which is a *different* problem with a different fix: that
  path must render the final state in the component itself, not via `<noscript>`.
  See `motion/reduced-motion-is-mandatory.md` — a visitor with reduced motion has
  JavaScript on, so the noscript rule never fires for them.
