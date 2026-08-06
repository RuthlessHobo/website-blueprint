---
title: Never remove focus outlines — replace them
area: craft
source: WCAG 2.1 SC 2.4.7 (Focus Visible)
url: https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html
added: 2026-08-06
tags: [accessibility, a11y, focus, keyboard, forms]
confidence: high
---

## The rule

`outline: none` without a visible replacement is an accessibility failure. Design the focus ring once, in the accent, and apply it globally via `:focus-visible`.

## Why it works

Keyboard users navigate by tabbing, and the focus ring is the **only** thing telling them where they are. Removing it doesn't make the site cleaner — it makes the site unusable without a mouse, silently, for people who will never file a bug about it.

The reason designers reach for `outline: none` is that the *default* ring is ugly and appears on mouse clicks too. `:focus-visible` solves exactly that: the browser applies it only when focus arrived via keyboard, so you get a clean pointer experience **and** a working keyboard experience. There's no longer a tradeoff to make.

## How to apply

One global ring, in the accent, defined once:

```css
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
  border-radius: var(--radius-sm);
}
```

`outline-offset` is what makes it look designed rather than default — it lets the ring breathe around the element instead of hugging it.

Test it: load the page, press <kbd>Tab</kbd> repeatedly, and confirm you can always see where you are, in a sensible order, including inside modals and dropdowns.

## When it does not apply

- **`:focus` (without `-visible`) can reasonably be suppressed** on elements you programmatically focus, like a modal container that receives focus on open — the ring on a whole dialog box is noise. Use `tabindex="-1"` plus `focus:outline-none` there specifically, never globally.
- **Custom focus treatments are fine** — a ring, a background shift, a border change — as long as the contrast is at least 3:1 against the adjacent surface and it's unmistakable. The rule is "visible", not "outline".
