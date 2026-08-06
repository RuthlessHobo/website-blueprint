# website-blueprint

A **factory** for building websites. This repo produces sites; it is not itself a site.

```
.claude/skills/figma-website-design-blueprint/   the method (SKILL.md + full reference)
knowledge/                                        accumulated rules, one per file, cited
templates/next-starter/                           Next 16 + Tailwind v4 + Motion 13
scripts/new-site.sh                               stamp out a new site project
docs/                                             workflow, deploy, contribution format
```

## Before building any site

1. **Invoke the skill.** `/figma-website-design-blueprint` — it decides Path A (from a Figma frame) or Path B (from a written brief) and carries the full method. Do not freelance a site build past it.
2. **Read the relevant `knowledge/` notes.** Grep `knowledge/INDEX.md` for the topic first; the notes are short and they override generic instincts. If a note contradicts what you were about to do, the note wins — it came from someone who shipped.
3. **Lock tokens before components.** Non-negotiable. See below.

## The one rule that matters

> A component may only reference already-defined tokens.

If you are about to write a raw hex value, a raw pixel number, or a one-off shadow — **stop**. That means a token is missing, not that this component is a special case. Add the token to `app/tokens.css`, then use it.

This is the difference between output that looks designed and output that looks like default AI slop. It is worth being pedantic about.

## Site generation order

Tokens → hero → features → pricing → testimonials → footer → **motion last**.

One section at a time, reviewed against the design before the next one starts. Never generate a whole page in one shot; unwinding a bad page costs far more than fixing one section.

## Working on the template

`templates/next-starter/` is a real, building project — `npm run build` must pass before any change to it is committed.

- Tailwind v4 is **CSS-first**. Tokens live in `app/tokens.css` inside `@theme`. There is deliberately **no `tailwind.config.js`** — a second config is a second source of truth waiting to drift. Don't add one.
- `lib/motion.ts` restating the easing curve is the only intentional duplication in the project (JS can't read CSS custom properties at module scope). Keep it in sync with `tokens.css`; don't add a third place.
- Every animated component needs a `prefers-reduced-motion` path. `components/Reveal.tsx` is the pattern to copy.
- `node_modules/` and `.next/` are gitignored but `package-lock.json` is committed, so the template installs reproducibly.

## Working on knowledge

Format is strict on purpose — see `docs/adding-knowledge.md`. Every note needs frontmatter with a real `source`, and every claim needs to be actionable. A note that says "use good spacing" is worse than no note. Add the note file, then add its line to `knowledge/INDEX.md`.

## Conventions

- Sites built from here live in their **own repos**, not in this one.
- Prettier defaults for formatting. No linter is wired up yet — if you add one, wire it into a pre-commit hook, don't just leave a config.
