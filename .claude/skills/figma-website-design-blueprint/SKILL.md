---
name: figma-website-design-blueprint
description: Build a premium, "expensive-looking" website end-to-end — from a Figma design (read live via the Figma MCP tools) into working Next.js + Tailwind + Framer Motion code, deployed to Vercel. Also works with no Figma file at all, using a bundled bank of 85+ cinematic generation prompts to design a site from scratch. ALWAYS use this skill whenever the user wants to build/design a website, mentions Figma alongside a site build, asks for a "cinematic" or "premium" or "Awwwards-style" landing page, wants to turn a Figma frame/link into code, or wants a SaaS/portfolio/launch/agency/e-commerce/app/event/luxury site — even if they don't say "design system" or name this skill explicitly. Also use it any time the output of a site build looks generic, cheap, or inconsistent and needs a token-based design pass.
---

# Figma → Website Design Blueprint

This skill turns a Figma design (or, absent one, a written brief) into a real, deployed website — while enforcing the design discipline that separates "looks expensive" from "looks like default AI output": a small closed set of tokens (color, spacing, radii, shadow, motion), never raw values improvised per component.

Full reference material — the design-token method, the prompt bank, and the Figma→Vercel operational course — lives in `references/design-system-blueprint.md`. Read it in full before generating any design tokens or code; it is the actual content of this skill, not optional background.

## Decide the entry point

- **A Figma file/frame exists** → go to [Path A: From Figma](#path-a-from-figma).
- **No Figma file, or the user wants to skip Figma** → go to [Path B: From a prompt](#path-b-from-a-prompt-no-figma).

Both paths converge on the same discipline: lock tokens first, then generate code section-by-section, never the reverse.

## Path A: From Figma

1. **Get the frame link.** Ask the user for the Figma frame URL (Share → Copy link) if they haven't given one, or grab it from context if they already have a `figma.com` URL open.
2. **Pull design context**, don't guess it. Use the Figma MCP tools directly:
   - `get_design_context` (or `get_code` if available) on the frame — this is the primary read; it returns layout, colors, fonts, spacing, and structure.
   - `get_metadata` first if you need to find a node ID from a page-level link, or to get an overview of section structure before drilling in.
   - `get_screenshot` to visually sanity-check what you extracted against what the frame actually looks like.
   - If Figma MCP access fails or errors, fall back to asking the user for screenshots of the frame plus the link — fidelity drops but it's workable.
3. **Extract tokens explicitly** — don't let this stay implicit in your head. Ask yourself (and state back to the user) the exact hex values, the spacing numbers, the font names/sizes, the radii, the shadows. Map whatever Figma gives you onto the token categories in section 9 of the reference file (`--ink`, `--paper`, `--accent`, `--space-*`, `--radius-*`, `--shadow-*`, `--ease-signature`).
4. **Run the token checklist** from the reference file's "Your build checklist" (end of section 1-9) as a definition-of-done. If a value in the Figma file doesn't cleanly map to one of these categories — e.g. three different blues, or radii that don't form a clean family — flag it to the user and propose collapsing it down, rather than faithfully reproducing the inconsistency into code.
5. Proceed to [Code generation](#code-generation-both-paths).

## Path B: From a prompt (no Figma)

1. Ask the user what kind of site this is (SaaS, portfolio, launch, agency, e-commerce, app, event, luxury/fashion) if not already obvious, and what the brand/product actually is.
2. Open `references/design-system-blueprint.md` and find the matching category under "AI Prompt Kit" → "SITE prompts". Each entry has a ready-made prompt plus a one-line tuning tip — use it as the base for the hero and adapt the bracketed placeholders to the user's actual product.
3. Use "The Formula" section (same file) if nothing in the bank fits — it breaks any cinematic prompt into 6 blocks: What → Structure → Style/DNA → Motion → Stack → Reference. Compose a new prompt from those blocks rather than inventing an unstructured one.
4. Before writing any code, still lock down the token set (color/spacing/type/radii/shadow/motion) per sections 1-9 of the reference file — a prompt-generated design still needs the same closed-token discipline, otherwise it drifts the moment you build a second component.
5. Proceed to [Code generation](#code-generation-both-paths).

## Code generation (both paths)

1. **Scaffold first**: a clean Next.js + Tailwind + Framer Motion project, ready for Vercel. Put every token from step above into a single source of truth (a `:root` CSS block or a `tailwind.config` theme extension) before writing a single component — this mirrors reference file section 9 ("Tokens & documentation").
2. **Generate one section at a time** (hero, then features, then pricing, then testimonials, then footer) — not the whole page in one shot. Review each against the design/prompt before moving to the next; it's much cheaper to fix one section than to unwind a whole page.
3. **Enforce the core rule from reference file section 7**: a component may only reference already-defined tokens. If you're about to write a raw hex value, a raw pixel number, or a one-off shadow, stop — that means a token is missing, not that this component is a special case. Add the token, then use it.
4. **Add motion last**, once the static sections are approved — one signature easing curve, two duration bands, staggered reveals, and always a `prefers-reduced-motion` fallback (reference file section 8).
5. **Run it locally** (`npm install && npm run dev`), compare side-by-side against the Figma frame or the original prompt/reference image, and iterate by describing the specific mismatch ("the title is smaller than in the design", "spacing is too tight") rather than regenerating from scratch.

## Shipping it

Follow the course in `references/design-system-blueprint.md` ("Course: From Figma to Live Website") for the exact steps and copy-paste prompts to:
- Push the project to GitHub
- Deploy to Vercel (auto-detects Next.js)
- Attach a custom domain (A record `76.76.21.21` for root, CNAME for `www` — don't swap them)

That same file has a troubleshooting table (Module 8) for the common failure modes: MCP access errors, build failures, design mismatches, images disappearing on deploy, and domain propagation issues — check there before improvising a fix.

## What "done" looks like

Before calling a section or page finished, re-run the checklist from reference file section "Your build checklist": one canvas, one ink, one accent (+ 2 variants), a closed spacing scale, two fonts, a fixed type scale, one radii family, a 3-step shadow set, core components built purely from tokens, one signature easing curve, and every value documented in one token source. If you can't check a box, that's the next thing to fix — not something to ship around.
