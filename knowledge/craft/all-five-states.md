---
title: Define all five states before shipping a component
area: craft
source: The Design System Blueprint (bundled reference, §7) — GRIGOLETTO
added: 2026-08-06
tags: [components, states, hover, focus, disabled, loading]
confidence: high
---

## The rule

A component isn't done at "it renders". It's done when **default, hover, focus-visible, active, and disabled** are all defined — plus **loading** and **empty** wherever data is involved.

## Why it works

Missing states are where interfaces feel broken rather than ugly. A button with no `:active` state feels unresponsive — the user clicks and nothing acknowledges it, so they click again. A card grid with no empty state renders as a blank void the first time a real user hits it, and looks like a bug. A submit button with no loading state gets double-submitted.

These are also the states that never appear in a Figma frame, which is exactly why they get skipped: the design showed one state, so one state got built.

## How to apply

Run the checklist per component before calling it done:

| State          | Question                                              |
| -------------- | ----------------------------------------------------- |
| default        | Resting appearance                                    |
| hover          | Pointer over it — does it acknowledge?                |
| focus-visible  | Keyboard-reached — is the ring visible and on-brand?  |
| active         | Mid-press — is there tactile feedback?                |
| disabled       | Unavailable — visually distinct AND `aria-disabled`?  |
| loading        | Async in flight — is it non-interactive?              |
| empty          | Zero items — is there copy, not a void?               |
| error          | Failed — is the message actionable?                   |

All states from tokens, never one-off values:

```tsx
"bg-ink text-paper hover:bg-accent active:scale-97 disabled:opacity-40";
```

## When it does not apply

- **Purely presentational, non-interactive elements** — a divider, a static heading. No interaction, no interaction states.
- **Loading/empty/error don't apply** to components with no async data. Don't invent an empty state for a hero.
- **Disabled is often the wrong pattern anyway.** A disabled button gives no reason and isn't focusable by default, so screen-reader users can't discover why the form won't submit. Prefer an enabled button that validates and explains on click.
