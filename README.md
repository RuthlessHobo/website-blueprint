# website-blueprint

**A factory for building websites that look expensive.**

This repo is not a website. It is the thing that makes websites: a skill that teaches an AI agent the design discipline, a token-first Next.js starter, and a growing knowledge base distilled from working web developers and designers.

Every site built from here gets its **own** repo. This one stays the source of the method.

```
.claude/skills/    the figma-website-design-blueprint skill (version-controlled here)
knowledge/         the growing brain — one rule per file, cited to a source
templates/         next-starter — Next 16 + Tailwind v4 + Motion 13, token-first
scripts/           new-site.sh — stamp out a new site project
docs/              workflow, deployment, and how to add knowledge
```

## Start a new site

```bash
./scripts/new-site.sh acme-landing ~/Developer
```

That copies the starter, renames it, runs `npm install`, and makes the first commit. Then open the new folder with an agent and say:

> Using `/figma-website-design-blueprint`, build the hero from this Figma frame: <link>

No Figma file? The skill has a bank of 85+ cinematic prompts covering SaaS, portfolio, launch, agency, e-commerce, app, event, and luxury. Just say what the product is.

## The method, in one paragraph

Lock a **small closed set of tokens** — one canvas, one ink, one rationed accent, two fonts, one 8-point spacing scale, one radius family, four shadows, one easing curve — into a single source of truth *before* writing a single component. Then generate the page one section at a time, where every component references only those tokens. Motion goes on last. The result reads as expensive not because anything rare was added, but because everything arbitrary was removed.

Full method: [`.claude/skills/figma-website-design-blueprint/references/design-system-blueprint.md`](.claude/skills/figma-website-design-blueprint/references/design-system-blueprint.md)

## The knowledge base

`knowledge/` is the part that compounds. Every time you learn something real from a developer, a talk, a teardown, or a shipped project, it becomes one file with a citation. Agents read it before they build.

See [`docs/adding-knowledge.md`](docs/adding-knowledge.md) — it takes about two minutes per note, and the format is deliberately strict so 200 notes stay as usable as 5.

| Area                        | What lives there                                          |
| --------------------------- | --------------------------------------------------------- |
| `knowledge/design/`         | color, type, spacing, layout, hierarchy                   |
| `knowledge/motion/`         | easing, choreography, scroll, reduced-motion              |
| `knowledge/craft/`          | component patterns, states, accessibility, forms          |
| `knowledge/performance/`    | Core Web Vitals, images, fonts, bundle discipline         |
| `knowledge/seo/`            | metadata, structured data, crawlability                   |

## Stack

Next.js 16 · React 19 · Tailwind v4 (CSS-first `@theme`, no config file) · Motion 13 · TypeScript · Vercel

## License

MIT for the code in `templates/` and `scripts/`. The `knowledge/` notes cite their sources; credit the original authors when you reuse them.
