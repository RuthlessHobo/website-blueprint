# Adding knowledge

The `knowledge/` directory is the part of this repo that compounds. The format is strict on purpose: 200 notes need to stay as usable as 5, and the only way that holds is if every note is short, cited, and **actionable**.

Budget about two minutes per note.

## The format

One rule per file. Filename is a kebab-case slug of the rule. Drop it in the right subdirectory.

```markdown
---
title: Optical alignment beats mathematical alignment
area: design
source: <who you actually got this from — a name, a talk, a teardown, a repo>
url: <link, if one exists>
added: 2026-08-06
tags: [spacing, icons, buttons]
confidence: high
---

## The rule

Icons inside buttons need 1–2px of manual offset to *look* centered, because
glyph bounding boxes rarely match their visual mass.

## Why it works

The eye reads the ink, not the box. A right-pointing arrow centered by its
bounding box reads as sitting too far left, because its visual weight is in the
stem, not the tip.

## How to apply

Nudge with `translate`, never by changing padding — padding is on the 8-point
scale and must stay there.

\`\`\`tsx
<span className="translate-x-px">→</span>
\`\`\`

## When it does not apply

Perfectly symmetrical glyphs (a dot, a plus, a circle). Don't nudge those.
```

## The fields

| Field        | Required | Notes                                                                |
| ------------ | -------- | -------------------------------------------------------------------- |
| `title`      | yes      | State the **rule**, not the topic. "Optical alignment beats…", not "Alignment" |
| `area`       | yes      | `design` · `motion` · `craft` · `performance` · `seo`                |
| `source`     | yes      | Who this came from. A person, a talk, a teardown, a shipped project  |
| `author`     | no       | If a specific person deserves credit                                 |
| `url`        | no       | Link it if it exists                                                 |
| `added`      | yes      | `YYYY-MM-DD`, absolute — never "last week"                           |
| `tags`       | yes      | Lowercase. How future-you will actually search                       |
| `confidence` | yes      | `high` (shipped it / measured it) · `medium` (credible source, untested) · `low` (interesting, unverified) |

## The four sections

**The rule** — one or two sentences. If you can't state it in two sentences, it's two notes.

**Why it works** — the mechanism. This is what stops the note from being cargo-cult, and it's what lets an agent generalize the rule to a case you didn't anticipate.

**How to apply** — concrete. A snippet, a value, a checklist item. If there's nothing concrete here, the note isn't ready.

**When it does not apply** — the most valuable section and the one everyone skips. A rule with no stated boundary gets applied everywhere and starts doing damage.

## After writing it

Add one line to `knowledge/INDEX.md` under the right heading:

```markdown
- [Optical alignment beats mathematical alignment](design/optical-alignment.md) — icons in buttons need 1–2px of manual offset
```

The index is what agents grep first, so the hook after the em-dash matters — it should be enough to decide whether to open the file.

## What not to add

- **Anything vague.** "Use good hierarchy" is worse than no note; it takes up context and teaches nothing.
- **Generic framework docs.** If it's in the Next.js or Tailwind docs, link it, don't transcribe it. This base is for the stuff that *isn't* written down.
- **Personal preference with no mechanism.** If you can't answer "why does this work", it goes in with `confidence: low` and an honest note, or not at all.
- **Anything that contradicts an existing note without saying so.** Open the old note, and either update it or add a `## Conflicts with` section pointing at the other one. Two silently contradictory notes are worse than either alone.

## Deprecating a note

Don't delete — the reasoning has value. Add to the frontmatter:

```yaml
status: superseded
superseded_by: design/newer-note.md
```

and leave a line at the top of the body saying what changed and why.
