# Workflow

From "I need a website" to a live URL.

## 1. Scaffold

```bash
./scripts/new-site.sh acme-landing ~/Developer
cd ~/Developer/acme-landing
npm run dev
```

You now have a building Next.js project with a complete but placeholder token set, and its own git history.

## 2. Lock the tokens

**This is the step people skip, and skipping it is why AI-built sites look generic.** Nothing else in this workflow matters if you get this wrong.

**With a Figma frame (Path A)** — get the frame URL (Share → Copy link) and let the skill pull it via the Figma MCP tools. It reads real layout, colors, fonts, and spacing rather than guessing. Then map what comes back onto the token categories in `app/tokens.css`.

If the Figma file has three different blues, or radii that don't form a clean family — **flag it and propose collapsing it**. Do not faithfully reproduce an inconsistency into code; you'll be maintaining it forever.

**Without Figma (Path B)** — say what the product is and which of the eight categories it falls into (SaaS, portfolio, launch, agency, e-commerce, app, event, luxury). The skill has a ready-made cinematic prompt per category, plus a formula for composing a new one. You still lock tokens before code.

Either way, finish by running the checklist in the site's `TOKENS.md`. Every box, locked.

## 3. Build one section at a time

Order: **hero → features → pricing → testimonials → footer.**

Review each against the design before starting the next. Regenerating one section is cheap; unwinding a whole generated page is not.

The rule that holds this together: a component may only reference already-defined tokens. Raw hex, raw pixels, or a one-off shadow means a token is missing — add it to `tokens.css` first.

## 4. Motion last

Only once the static sections are approved. One signature curve, two duration bands, staggered reveals, `prefers-reduced-motion` fallback. `components/Reveal.tsx` is the pattern — copy it rather than hand-rolling per-section animation.

See `knowledge/motion/` before you start.

## 5. Review

```bash
npm run build      # must pass
npm run typecheck
```

Then the eye pass — open it next to the Figma frame and describe the **specific** mismatch ("the title is smaller than in the design", "the spacing under the hero is too tight"). Do not regenerate from scratch; iterate on the diff.

Off-scale spacing audit:

```bash
grep -rnE '\b(p|m|gap|space-[xy])-(5|7|9|10|11)\b' app components
```

## 6. Ship

See [`deploy.md`](deploy.md).

## 7. Feed what you learned back

If the build taught you something — a pattern that worked, a trap you hit, a rule a developer gave you — write it into `knowledge/` while it's fresh. That's the whole point of this repo compounding instead of just existing.

See [`adding-knowledge.md`](adding-knowledge.md). Two minutes.
