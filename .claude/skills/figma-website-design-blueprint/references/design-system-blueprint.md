# The Design System Blueprint

Build a design system that makes any site look expensive.

This is the exact method behind premium interfaces: the rules for symmetry, spacing (the Fibonacci/modular scale), color, typography, borders, shadows, components, and motion — each shown with a clear, worked example. No fluff. Every rule comes with the reasoning, the real values, and a **Do this** you apply to your own work.

**How to use it:** read top to bottom once to absorb the method, then keep the final checklist open while you build your own system. Everything is tool-agnostic — the principles work in Figma, in code, or with an AI agent.

---

## 1. Why systems look expensive

*The look you can't quite name is just constraint, applied everywhere at once.*

**The rule** — Premium is not more; it is fewer decisions, repeated with discipline: one small palette, one or two typefaces, one accent, one spacing scale — enforced on every screen without exception.

**Why it works** — The eye reads consistency as intention, and intention as quality. When every corner radius, gap, and grey is drawn from the same tiny set, the brain stops noticing individual elements and starts perceiving a whole — that seamlessness is what "expensive" actually feels like. Amateur work looks cheap not because any single choice is wrong, but because there are too many unrelated choices fighting for attention. Constraints remove that noise; cohesion is the residue.

**Example** — The same button, built two ways.

```
AMATEUR — every value improvised
  bg #3B82F6      radius 6px     padding 11px 18px
  font Roboto     shadow 0 2px 8px rgba(0,0,0,.25)
  hover #2563EB   (a different blue than anywhere else)
  ...next button: radius 10px, padding 14px 20px, another blue

SYSTEM — every value drawn from the set
  bg  #2F6FED (the one accent)     radius 12px (from the radii family)
  padding 16px 24px (8-pt scale)   font Inter (the one body sans)
  hover #4C82FF (defined accent variant, not a new color)
  ...next button: identical tokens. And the one after that.
```

Nothing in the "system" column is fancier. It is simply the *same* — and sameness, held across a whole site, is the entire trick.

**Do this**
1. Cap your palette before you design: one warm canvas, one near-black ink, two greys, one accent with two variants. Write the hex values down; treat the list as closed.
2. Choose at most two typefaces — one display, one body — and delete every other font from the file.
3. Pick one accent and one accent only. Every link, focus ring, and primary button uses it; nothing else may.
4. Define one spacing scale and one radii family, then forbid yourself any value that isn't on them.
5. Audit an existing screen: count the distinct blues, radii, and font sizes. Every number above one per role is a decision to eliminate.

**Avoid** — Adding a "just this once" exception. The first off-system value is permission for the next fifty, and the cohesion collapses the moment the pattern is broken.

---

## 2. Grid, symmetry & the modular scale

*Whitespace is not empty; it is rhythm — and rhythm needs a beat.*

**The rule** — Every measurement on the page — margins, padding, gaps, offsets — snaps to a single spacing scale built on an 8-point base (or a ~1.5 modular ratio), so nothing is ever "roughly" aligned.

**Why it works** — Consistent spacing creates an invisible grid the eye can feel even when it can't see it; elements that share a rhythm read as related, and related elements read as designed. An 8-point base works because it divides cleanly across screen densities and compounds into a musical progression — 8, 16, 24, 32 — rather than arbitrary 13s and 27s. Generous, *scaled* whitespace is the single strongest signal of premium: it tells the viewer the content is confident enough to breathe. Symmetry and optical alignment then do the finishing work — the brain rewards balance and punishes the near-miss.

**Example** — The spacing scale for the example system. Everything on the page is one of these numbers, nothing between.

| Token | Value | Typical use |
| --- | --- | --- |
| `space-1` | 8px | Icon-to-label gaps, tight inline spacing |
| `space-2` | 16px | Padding inside compact controls, list-item gaps |
| `space-3` | 24px | Card padding, gaps between related blocks |
| `space-4` | 32px | Spacing between components in a section |
| `space-5` | 48px | Section internal padding, larger separations |
| `space-6` | 64px | Vertical rhythm between major sections |

```css
Section padding : 64px top/bottom (space-6)
Card padding    : 24px all sides  (space-3)
Heading -> body : 16px            (space-2)
Body -> button  : 32px            (space-4)
Icon -> label   : 8px             (space-1)
```

Optical note: mathematical centering is not always visual centering. A right-pointing arrow or a triangle looks off-center when its bounding box is centered — nudge it 1–2px toward its visual mass so it *reads* centered. Trust the eye over the coordinates.

**Do this**
1. Define the scale — 8 / 16 / 24 / 32 / 48 / 64 — as named tokens and use only those values for every gap and pad.
2. Set a base unit of 8px and make all component dimensions land on multiples of it; if something needs 20px, decide between 16 and 24 rather than inventing 20.
3. Establish vertical rhythm: pick one large value (64px) for the space between major sections and hold it site-wide so the page has a steady pulse.
4. Increase whitespace before you increase content — when a layout feels cheap, the fix is usually more space, not more elements.
5. Check symmetry on a real grid overlay, then correct by eye: align to optical edges (the visual mass) rather than bounding boxes, especially for icons, glyphs, and italic type.
6. Let related items share a smaller gap and unrelated items a larger one — proximity should encode grouping, not accident.

**Avoid** — Freehand nudging elements until they "look about right." Off-grid values a few pixels apart create a subtle vibration the viewer can't name but always feels as amateur.

---

## 3. Color — the small-palette method

*One warm canvas, one confident ink, one accent used like punctuation — that's the whole palette.*

**The rule** — Build from a small, fixed palette: a warm off-white canvas (never flat `#FFFFFF`), a near-black ink, two greys, and exactly one accent with two variants — because **accent is a moment, never a surface.**

**Why it works** — Flat pure white is the fingerprint of a default, untouched template; a subtly warm canvas reads as chosen, and "chosen" reads as crafted. Near-black ink instead of `#000` softens contrast to a level the eye finds refined rather than harsh. Restraint on the accent is what makes it powerful: when blue appears only on the one link, the one primary action, the one focus ring, each use carries weight — flood a whole surface with it and the signal drops to noise. Two greys are enough to build an entire hierarchy of secondary text and borders; more greys just muddy the ladder.

**Example** — The full palette for the example system. Note the vertical gradient on the canvas — warmth that moves — and how narrowly the accent is scoped.

| Role | Value | Where it appears |
| --- | --- | --- |
| Canvas (top) | `#FAFAF8` | Page background, top of a soft vertical gradient |
| Canvas (bottom) | `#F4F3EF` | Same background, warm off-white, bottom of gradient |
| Ink | `#16181D` | Primary text, headings — near-black, never `#000` |
| Ink soft | `#1D2027` | Secondary headings, high-emphasis body |
| Grey secondary | `#8B8F98` | Captions, labels, supporting copy |
| Border | `rgba(22,24,29,0.12)` | Hairlines, dividers, input outlines |
| Accent | `#2F6FED` | The one blue — links, primary button, focus ring |
| Accent hover | `#4C82FF` | Hover / active state of accent elements |
| Accent deep | `#1E5AD6` | Pressed state, accent text where more contrast is needed |
| Dark surface | `#0E0F12` / `#16181D` | Optional inverted sections, footers |

```css
/* Warm canvas — the gradient is the point; flat white is not */
background: linear-gradient(180deg, #FAFAF8 0%, #F4F3EF 100%);

/* Accent as a moment, not a surface */
.link,
.btn-primary { color/background: #2F6FED; }   /* the one place blue lives */
.btn-primary:hover  { background: #4C82FF; }
.btn-primary:active { background: #1E5AD6; }

/* Sections, cards, and heroes stay on the warm canvas — never the accent */
```

**Do this**
1. Replace every `#FFFFFF` with a warm off-white (`#FAFAF8`), and give the page background a subtle vertical gradient toward `#F4F3EF` so the canvas has depth, not flatness.
2. Set body text to a near-black ink (`#16181D`), never `#000000` — the small step back from pure black is what reads as considered.
3. Choose one accent and give it exactly two variants — a lighter hover and a deeper pressed state — then use it only on interactive moments: links, the primary action, focus states.
4. Build your entire text hierarchy from ink, ink-soft, and one grey (`#8B8F98`); use a low-opacity ink for borders (`rgba(22,24,29,0.12)`) so hairlines sit *in* the surface rather than on top of it.
5. Reserve large color fields for a single optional dark surface (`#0E0F12`); let contrast between warm canvas and deep dark carry drama, not the accent.
6. Test the palette in grayscale — if the hierarchy still reads with the color removed, the values are doing the work and the accent is free to be decoration, not a crutch.

**Avoid** — Filling a hero, card, or full section with the accent color. The moment blue becomes a surface it stops being special, and the page tips from premium back into template.

---

## 4. Typography — the two-family system

*One display, one workhorse — a fixed scale does the rest.*

**The rule** — Choose exactly two typefaces: one expressive display serif for headlines and one neutral geometric sans for everything else, then size every piece of text from a single fixed scale instead of picking numbers by feel.

**Why it works** — Two families give you contrast without chaos: the serif carries personality, the sans carries information, and the eye reads the pairing as "considered." A fixed modular scale removes the dozen arbitrary font sizes that make amateur sites feel noisy — when every size is deliberate, the page reads as designed rather than assembled. The tension between a warm display serif and a cool geometric sans is exactly what expensive brands rent to look premium.

**Example** — The example system pairs a display serif (e.g. Fraunces) with a geometric body sans (e.g. Inter), and locks every size to one scale:

| Token | Size | Line-height | Tracking | Casing | Family | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Label / chip | 12px | 1.3 | +1px | UPPERCASE | Sans | Eyebrows, tags |
| Button | 14px | 1.0 | +1.5px | UPPERCASE | Sans | CTAs, controls |
| Nav | 16px | 1.4 | 0 | Sentence | Sans | Menus, links |
| Body | 18px | 1.5 | 0 | Sentence | Sans | Paragraphs |
| Lead | 20px | 1.5 | 0 | Sentence | Sans | Intros, subheads |
| H1 mobile | 28px | 1.1 | -0.25px | Sentence | Serif | Headlines (small) |
| H1 desktop | 56px | 0.95–1.0 | -0.5px | Sentence | Serif | Hero headlines |

The governing rules: **line-height tightens as size grows** (body sits loose at 1.5; the 56px display collapses to ~0.95–1.0 so the headline reads as one shape). **Letter-spacing moves opposite to size** — small uppercase text opens up (+1 to +1.5px) so caps don't jam together, while large display text tightens (-0.5px) to close the gaps big letters create. **Casing is a role, not a decoration**: uppercase belongs only to tiny labels and buttons; headlines and body always stay sentence case.

**Do this**
1. Pick your two families — one display serif, one geometric sans — and delete every other font from the project.
2. Copy the scale above as tokens (`--text-body: 18px`, etc.) and forbid any font-size that isn't one of them.
3. Set body to 18px/1.5 as the anchor, then tighten line-height step by step as sizes climb toward the 56px display at ~0.95.
4. Add +1 to +1.5px tracking to anything 14px and under that is uppercase; add -0.5px to the 56px display.
5. Reserve uppercase for labels and buttons only — never headlines, never paragraphs.
6. Test the pairing at hero scale first: if the serif H1 and sans lead don't feel like tension-plus-harmony, you've got the wrong two fonts, not the wrong sizes.

**Avoid** — Setting big display type at body line-height (1.5). A 56px headline at 1.5 floats apart into disconnected lines; it must sit tight (~0.95–1.0) to read as a single confident statement.

---

## 5. Borders & radii — the radius family

*Round everything — but round it by the right amount.*

**The rule** — Never ship a sharp 0px corner; instead define a small family of radii and match the radius to the element's size, using borders, shadows, and fills as a strict decision order rather than layering all three.

**Why it works** — Sharp corners read as default, unstyled, engineering-first. Softened corners read as designed and physical, like real objects. But a single radius applied everywhere looks worse than none — a button and a full-width card need different curvature to feel proportional. Matching radius to size keeps the *visual* roundness consistent even though the pixel values differ, which is what makes the whole surface feel like one system.

**Example** — The example system uses one radius family, scaled to element size:

| Token | Radius | Applies to |
| --- | --- | --- |
| `radius-input` | 8px | Inputs, selects, small controls |
| `radius-card` | 12px | Standard cards, tiles, popovers |
| `radius-card-lg` | 16px | Large cards, modals, media blocks |
| `radius-button` | 24px | Buttons, prominent pills |
| `radius-pill` | 999px | Chips, tags, avatars, toggles |

Corners are never sharp — the floor is 8px. The principle: **smaller elements take smaller radii, larger elements take larger radii**, so a 40px input at 8px and a 480px card at 16px look equally rounded to the eye.

Then follow a strict **decision order** for separating one surface from another — pick the first that works, don't stack all three:

```
1. FILL      — separate by background color first.
              A card is a lighter/darker surface than the page. Cheapest, calmest.
2. SHADOW    — if fill isn't enough, lift it with elevation (see section 6).
              Implies the card floats above the page.
3. BORDER    — only if it must sit flush with no elevation.
              Use a hairline, never a hard 1px solid grey.
```

On dark surfaces, borders should be **hairlines built from alpha**, not opaque grey — this keeps them reading as a soft edge of light rather than a drawn line:

```
Dark surface:    #0E0F12
Hairline border:  1px solid rgba(255,255,255,0.10)
```

**Do this**
1. Define the five radius tokens above and ban raw `0` corners across the project.
2. Assign radius by element size, not by taste: inputs 8px, cards 12–16px, buttons 24px, chips 999px.
3. For every panel, ask the decision order in sequence — can fill alone separate it? Then shadow? Only then reach for a border.
4. Replace all opaque grey borders on dark surfaces with `rgba(255,255,255,0.10)` hairlines.
5. Keep hairlines at 1px — a "hairline" that's 2px or a hard grey stops being a hairline.
6. Verify proportional roundness by eye: a small control and a large card should look equally soft, not identical in pixels.

**Avoid** — Wrapping a card in a solid 1px grey border *and* a shadow *and* a fill change. Three separators fighting for the same edge is the surest tell of an amateur layout; pick one.

---

## 6. Shadows & elevation

*Soft, low-opacity, and one glow — that's the whole vocabulary.*

**The rule** — Use no more than three shadow steps, keep them soft and low-opacity so they read as ambient light rather than drop-shadows, and spend a single colored glow as one deliberate accent moment — never as a default.

**Why it works** — Cheap sites betray themselves with hard, dark, offset shadows that look like stickers peeling off the page. Real elevation is subtle: large blur, tiny offset, very low opacity, tinted toward the ink color rather than pure black. Capping the system at three steps (rest, raised, floating) keeps depth legible — the user can *feel* the hierarchy. The accent glow works precisely because it's rare: when everything else is a soft neutral shadow, one blue glow reads as intentional emphasis, a moment of light, not decoration.

**Example** — The example system's complete elevation set, tinted toward the ink (`#16181D` → `rgba(16,18,29,…)`) so shadows feel like the surface's own shade:

```css
/* three-step elevation — soft, low opacity, minimal offset */
shadow-sm:  0 1px 2px  rgba(16,18,29,0.06);   /* rest: inputs, flat cards */
shadow-md:  0 8px 24px rgba(16,18,29,0.10);   /* raised: cards, popovers */
shadow-lg:  0 20px 50px rgba(16,18,29,0.16);  /* floating: modals, menus */

/* one accent moment — used sparingly, mostly on dark surfaces */
glow-accent: 0 0 30px rgba(47,111,237,0.30);  /* accent blue #2F6FED @ 30% */
```

Note the pattern: as elevation rises, **blur and offset grow together** (1px→8px→20px offset, 2px→24px→50px blur) and opacity climbs only gently (0.06→0.10→0.16). Nothing exceeds 0.16 — soft is the point.

**Light vs dark surfaces:**

```
Light surface (page ~#FFFFFF):
  Elevation reads through the ink-tinted shadows above. Shadows do the work.

Dark surface (#0E0F12):
  Ink shadows nearly vanish — the eye can't see a dark shadow on a dark panel.
  Separate with a hairline instead:  1px solid rgba(255,255,255,0.10)
  Reserve the accent glow for the one element you want to feel lit:
    box-shadow: 0 0 30px rgba(47,111,237,0.30);
```

**Do this**
1. Define exactly three shadow tokens (`sm`, `md`, `lg`) and one `glow-accent`; delete every ad-hoc box-shadow.
2. Tint shadows toward your ink color, not pure black — pure `rgba(0,0,0,…)` reads colder and cheaper.
3. Keep opacity low: cap ambient shadows around 0.16 and let blur, not darkness, carry the depth.
4. On dark surfaces, stop relying on shadows — separate panels with the alpha hairline and let the glow be the only light.
5. Spend the accent glow on one element per view maximum (a primary CTA, a featured card) — its power is its rarity.
6. Map elevation to meaning: rest = `sm`, interactive/raised = `md`, overlay/floating = `lg`. Same z-height always gets the same shadow.

**Avoid** — Hard, dark, far-offset shadows like `0 4px 8px rgba(0,0,0,0.5)`. High opacity plus a pure-black tint is the single most common reason a layout looks unfinished; soften it and tint it toward the ink.

---

## 7. Components — build everything from tokens

Components are not new decisions. They are your tokens, assembled.

**The rule** — A component may only reference tokens you already defined; if a component needs a value that is not a token, you are missing a token, not a component.

**Why it works** — When every button, chip, and card pulls its color, spacing, radius, and shadow from the same named variables, nothing can drift. Change the accent once and every component updates in lockstep. This is what separates a system from a pile of one-off styles: consistency stops being a discipline you enforce by hand and becomes a property of the architecture. Define a small set of core components — CTA/button, tag chip, card, input, header/nav — and define every state (rest, hover, focus, active, disabled) so nothing is left to improvisation later.

**Example** — Three core components in the example system, each built only from tokens:

```css
/* Primary CTA — ink pill */
.cta {
  background: var(--ink);          /* #16181D */
  color: #fff;
  border-radius: var(--radius-xl); /* 24px */
  padding: var(--space-2) var(--space-4); /* 16px 32px */
  text-transform: uppercase;
  letter-spacing: 1.5px;
  box-shadow: var(--shadow-sm);
  transition: transform .3s var(--ease-signature),
              box-shadow .3s var(--ease-signature);
}
.cta:hover  { box-shadow: var(--shadow-md); }
.cta:active { transform: scale(0.97); }      /* the press */
.cta .icon  { color: var(--accent); }        /* #2F6FED arrow */

/* Tag chip — ink outline that fills on hover */
.chip {
  border: 1.5px solid var(--ink);
  border-radius: var(--radius-pill);   /* 999px */
  padding: var(--space-1) var(--space-2);
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: background .2s var(--ease-signature),
              color .2s var(--ease-signature);
}
.chip:hover { background: var(--accent); border-color: var(--accent); color: #fff; }

/* Card — the neutral container */
.card {
  background: var(--paper);        /* #FAFAF8 */
  border: 1px solid var(--hairline);
  border-radius: var(--radius-md); /* 12px */
  padding: var(--space-3);         /* 24px */
  box-shadow: var(--shadow-sm);
}
.card--dark { background: var(--surface-dark); color: var(--paper); } /* #0E0F12 */
```

Notice there is not a single raw hex value or pixel measurement in the component logic. Every value is a token reference.

**Do this**
1. List your core components: CTA/button, tag chip, card, input, header/nav. Resist adding more until these are perfect.
2. Build each one using only `var(--token)` references — no raw hex, no magic pixel numbers.
3. Define all five states for interactive components: rest, hover, focus, active, disabled.
4. Give the primary CTA one signature detail (here, the accent arrow and the `scale(0.97)` press) so it reads as *yours*.
5. When a component seems to need a value with no token, stop and add the token first, then reference it.
6. Reuse spacing tokens for padding instead of inventing per-component numbers.

**Avoid** — Copying a component's CSS and tweaking a hardcoded color for a variant. The moment a raw value lives inside a component, drift has already started.

---

## 8. Motion — the premium differentiator

Static design gets you polished. Motion is what makes it feel expensive.

**The rule** — One signature easing curve, applied everywhere, at consistent durations — no bounces, no springs, no exceptions.

**Why it works** — Cheap sites animate inconsistently: one element bounces, another snaps, a third eases differently. Expensive sites move as if a single hand controls everything. A single easing curve is the fingerprint of that hand. Restraint reads as confidence — a slow, unified fade communicates "considered" far more than a springy bounce communicates "fun." And respecting `prefers-reduced-motion` is not optional polish; it is the difference between a system built by an amateur and one built by a professional.

**Example** — The complete motion recipe for the example system:

```css
:root {
  --ease-signature: cubic-bezier(0.16, 1, 0.3, 1); /* fast-out, gentle-settle */
  --dur-ui: .4s;        /* 0.3–0.5s for UI feedback */
  --dur-entrance: 1.2s; /* 1.0–1.4s for section entrances */
}

/* Section reveal — fade + rise, staggered */
.reveal {
  opacity: 0;
  transform: translateY(32px);          /* 24–40px */
  transition: opacity var(--dur-entrance) var(--ease-signature),
              transform var(--dur-entrance) var(--ease-signature);
}
.reveal.is-in { opacity: 1; transform: translateY(0); }
.reveal:nth-child(2) { transition-delay: .1s; }  /* stagger 0.1–0.2s */
.reveal:nth-child(3) { transition-delay: .2s; }

/* Hover link — opacity, not color */
.link { transition: opacity .2s var(--ease-signature); }
.link:hover { opacity: 0.6; }

/* Accessibility — always */
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition-duration: .01ms !important; }
  .reveal { opacity: 1; transform: none; }
}
```

**Do this**
1. Pick one easing curve and store it as `--ease-signature`. Use it for every transition and animation.
2. Set two duration bands: fast for UI feedback (0.3–0.5s), slow for section entrances (1.0–1.4s).
3. Make reveals a fade plus a small `translateY` (24–40px), never a slide-from-off-screen.
4. Stagger grouped elements by 0.1–0.2s so they enter in sequence, not all at once.
5. For hover, drop opacity to ~0.6 rather than switching colors — quieter, more expensive.
6. Add a `prefers-reduced-motion` block that neutralizes motion and reveals content instantly.

**Avoid** — Bounces and springs. They read as playful, not premium, and they break the illusion of a single controlling hand.

---

## 9. Tokens & documentation

If a stranger — or an AI agent — can't apply your system, you don't have a system. You have a memory.

**The rule** — Every value lives as a named token in one `:root` block, named for what it means, so the entire system can be understood and applied without you in the room.

**Why it works** — A single source of truth eliminates the "which blue was it again?" problem permanently. Semantic names (`--accent`, `--space-3`, `--radius-md`) survive redesigns that literal names (`--blue`, `--px-24`) do not — when the accent changes from blue to green, `--accent` still makes sense. And documentation is leverage: a well-named token file is a brief a teammate, a client, or an agent can execute against with zero ambiguity. The system becomes portable, teachable, and durable.

**Example** — The example system's entire foundation in one block:

```css
:root {
  /* Color */
  --ink:          #16181D;
  --paper:        #FAFAF8;
  --accent:       #2F6FED;
  --surface-dark: #0E0F12;
  --hairline:     rgba(255,255,255,0.10);

  /* Spacing — 8-point scale */
  --space-1: 8px;   --space-2: 16px;  --space-3: 24px;
  --space-4: 32px;  --space-6: 48px;  --space-8: 64px;

  /* Radii */
  --radius-sm: 8px;   --radius-md: 12px;  --radius-lg: 16px;
  --radius-xl: 24px;  --radius-pill: 999px;

  /* Type */
  --font-display: "Fraunces", serif;
  --font-body:    "Inter", sans-serif;

  /* Shadows */
  --shadow-sm:   0 1px 2px  rgba(16,18,29,0.06);
  --shadow-md:   0 8px 24px rgba(16,18,29,0.10);
  --shadow-lg:   0 20px 50px rgba(16,18,29,0.16);
  --shadow-glow: 0 0 30px   rgba(47,111,237,0.30);

  /* Motion */
  --ease-signature: cubic-bezier(0.16, 1, 0.3, 1);
  --dur-ui: .4s;
  --dur-entrance: 1.2s;
}
```

> One file. Hand it to anyone — a developer, a designer, an agent — and they can build a page that looks like it came from you.

**Do this**
1. Collect every color, space, radius, font, shadow, and motion value into a single `:root` block.
2. Name tokens by meaning (`--accent`, `--space-3`), never by literal appearance (`--blue`, `--px-24`).
3. Keep scales numbered and ordered so relationships are obvious at a glance.
4. Add a one-line comment per group so a newcomer can navigate without asking.
5. Reference tokens everywhere downstream — components and pages should contain no raw values.
6. Treat this file as the contract: if it's not a token, it doesn't ship.

**Avoid** — Maintaining tokens in two places (a design file and the code) that drift apart. Pick one source of truth and derive everything else from it.

---

## 10. Worked example — a system decoded

Proof that constraints, not additions, are what make a site look expensive.

**The rule** — A cohesive system is built from a handful of locked constraints; the discipline of *not* adding is what produces the premium result.

**Why it works** — Walk through the example system end to end and you'll notice there is almost nothing in it — and that is precisely the point. Every decision is singular and deliberate. The absence of choices is what the eye reads as expensive. Cohesion is not achieved by adding polish on top; it is achieved by removing the ability to be inconsistent.

**Example** — The example system, decoded piece by piece:

> **The canvas** — Paper `#FAFAF8`, not pure white. A warm off-white already signals "considered" before a single word is read.
>
> **The ink** — Text is `#16181D`, a near-black with a trace of blue-grey. Softer than `#000000`, so the page reads calm instead of harsh.
>
> **One accent, used as a moment** — Blue `#2F6FED` appears exactly where it earns attention: the CTA's arrow, a chip's hover fill, a focus ring. Because it is rationed, it lands. A second accent would have halved its power.
>
> **Two fonts, two jobs** — A display serif carries headlines with editorial authority; a body sans handles reading. The tension between the two *is* the personality — no third font is invited.
>
> **The 8-scale** — Every gap is 8, 16, 24, 32, 48, or 64. Nothing in between. The rhythm is invisible but felt: the page breathes on a grid.
>
> **Soft radii** — 8/12/16/24, plus a 999px pill for anything that should feel human. One radius family, applied by role, never mixed at random.
>
> **Three shadows** — `sm` for resting cards, `md` for hover lift, `lg` for true elevation — plus one accent `glow` reserved for a single hero moment. Depth is a vocabulary of four, not an infinite gradient of guesses.
>
> **One signature easing** — `cubic-bezier(0.16, 1, 0.3, 1)` moves everything. Reveals fade and rise 32px; links fade to 0.6 on hover; the CTA presses to `scale(0.97)`. Nothing bounces. One hand controls all of it.
>
> **The ink-pill CTA** — Ink background, white uppercase label with +1.5px tracking, a 24px radius, an accent arrow, and that quiet `scale(0.97)` press. It is memorable because it is restrained.

Tie it together and the logic is unmistakable: **constraints → cohesion → looks expensive.** One canvas, one ink, one accent, two fonts, one spacing scale, one radius family, four shadows, one easing. The site looks expensive not because anything rare was added, but because everything arbitrary was removed. That is the whole method.

**Do this**
1. Audit your own system and count your decisions: how many accents, fonts, easings, spacing values?
2. Wherever the count is greater than one (or your intended few), cut until it isn't.
3. Assign each surviving choice a single job and never let it drift from that job.
4. Ration your accent — reserve it for moments that earn attention, not decoration.
5. Read the finished page and ask: could a stranger guess the rules from looking? If yes, the system is coherent.

**Avoid** — Adding one more "nice" color, font, or effect to a system that already works. The addition rarely improves it and almost always dilutes the cohesion you worked to build.

---

## Your build checklist

Copy this into your project. Check each box only when the decision is locked.

- [ ] **Canvas** — one background chosen (warm off-white or true dark), not pure `#FFFFFF`
- [ ] **Ink** — one primary text color, a softened near-black, not `#000000`
- [ ] **One accent + variants** — a single accent with hover/pressed/subtle tints defined; rationed for moments
- [ ] **Greys** — a small neutral ramp for borders, muted text, and surfaces
- [ ] **Spacing scale** — one 8-point scale (8/16/24/32/48/64); nothing in between
- [ ] **Two fonts** — one display + one body, each with a defined job
- [ ] **Type scale** — a fixed set of sizes and weights, no ad-hoc values
- [ ] **Radii family** — one set (e.g. 8/12/16/24 + 999 pill), applied by role
- [ ] **Shadow set** — a finite depth vocabulary (sm/md/lg + one optional glow)
- [ ] **Core components** — CTA/button, tag chip, card, input, header/nav — all built from tokens, all states defined
- [ ] **Signature easing** — one curve, two duration bands, reduced-motion fallback
- [ ] **Tokens documented** — every value named in one `:root` source of truth, ready for a stranger or an agent to apply

---

*Build one system, hold the line, and everything you ship starts to look expensive. — GRIGOLETTO*

---
---

# AI Prompt Kit (Cinematic Websites)

**The creative material to build cinematic websites with AI.** 85+ ready-made prompts (site, image, copy) + the formula to create your own. Paste it into the tool and generate.

**Cinematic DNA** (in every prompt): dark/near-black · dramatic light · depth and parallax · giant serif · film grain · Awwwards "Site of the Day" level.

**Compatible with:** v0 · Lovable · Bolt · Cursor · Claude Code · Base44

**How to use:** paste the prompt into the tool → generate 3–4 and pick the best → change the palette to match the brand → in code tools (Cursor/Claude Code) the stack is already included in the prompt.

## Redirects (map of what's below)

- 🖥️ **Site prompts** — SaaS/Digital Product · Portfolio/Personal Brand · Launch/Product Drop · Agency/Studio · E-commerce/Store · App/Mobile Showcase · Event/Conference · Luxury/Fashion/Jewelry
- 🖼️ **Image prompts** — Hero Backgrounds · Product on set · Abstract/3D render · Textures & Overlays · Human/Editorial · Environment/Landscape
- ✍️ **Copy prompts** — Headlines · Subheadlines · CTAs · Body sections · Pricing/FAQ/closing · Extras
- 🧬 **The Formula** — create your own prompts

---

## 🖥️ SITE prompts

*The site prompts are in English on purpose — AI tools (v0, Cursor, Claude Code…) perform better that way. Only change the `[BRACKETS]` and the palette.*

### 1. SaaS / Digital Product

**1.1 — "Site of the Day" hero** — Best for: SaaS, app, tool.
```
Create a cinematic dark-mode SaaS hero, full viewport. Near-black background (#0a0a0b) with a slow-drifting gradient mesh (amber→magenta) behind everything. Oversized serif display headline (clamp 56–120px, tight leading) on the left, thin sans subheadline below, and a single glowing CTA. On the right, a glassmorphic floating product card with soft inner glow and subtle scroll parallax. Add fine film grain, edge vignette, and a slow staggered fade-in on load. Fonts: Inter + Instrument Serif. Framer Motion for entrance + parallax. Make it feel like an Awwwards Site of the Day.
```
💡 swap amber→magenta for blue→cyan for a "cold tech" vibe.

**1.2 — Scroll-driven SaaS landing (full)** — Best for: an entire SaaS page.
```
Build a full cinematic SaaS landing in Next.js + Tailwind + Framer Motion + Lenis smooth scroll. Dark, dramatic, Apple × Awwwards. Sections: (1) hero with looping muted background video + gradient scrim + staggered word-reveal headline; (2) scroll-pinned feature showcase with horizontal parallax cards; (3) bento grid of product shots with hover glow; (4) glassmorphic pricing; (5) cinematic footer with giant CTA + film grain. Reduced-motion fallback, fully responsive, semantic HTML, swappable placeholder assets.
```
💡 ask for "swappable placeholder assets" to change images without touching the code.

**1.3 — SaaS with a 3D product** — Best for: hardware, gadget, an app with an "object".
```
Cinematic SaaS hero with an interactive 3D product centerpiece (Spline or React-Three-Fiber). Black stage, single dramatic key light on the object, soft floor reflection. Thin uppercase headline with wide tracking orbiting the object. Cursor-reactive parallax on the 3D model, drifting particle dust, floating glass nav on top. Weightless, premium, cinematic.
```
💡 no 3D? swap it for a product PNG with a dramatic shadow + mouse tilt.

**1.4 — Dashboard reveal (bento + motion)** — Best for: data-driven SaaS, analytics, fintech.
```
Design a cinematic "dashboard reveal" section. The dashboard UI starts blurred and tilted in 3D perspective, then snaps sharp and upright on scroll-into-view. Surround it with floating bento cards (metrics, charts, avatars) animating in with staggered springs. Dark theme, neon data accents, glass surfaces, ambient glow under the dashboard. Framer Motion scroll-linked animation.
```
💡 ask for the numbers/labels as variables so you can edit them without code.

**1.5 — Cinematic pricing + CTA** — Best for: closing the SaaS page.
```
Create a cinematic pricing + final CTA section on near-black. Three glassmorphic plan cards, the middle one elevated with an amber glow halo and a "Most popular" ribbon; on hover it lifts with soft shadow and intensified glow. Below, a full-width cinematic CTA band with oversized serif "Start building", animated gradient underline, film grain, and a magnetic button. Framer Motion micro-interactions.
```
💡 magnetic button = a button that "pulls" the cursor; ask for it explicitly.

### 2. Portfolio / Personal Brand

**2.1 — Editorial portfolio hero** — Best for: designer, photographer, creative.
```
Create a cinematic editorial portfolio hero, full viewport, dark. A single large duotone hero image (or muted portrait) bleeding to the edges, with an oversized serif name headline overlapping it and thin uppercase role/tagline. Fine grain, slow ken-burns zoom on the image, cursor-follow spotlight. Minimal glass nav. Fonts: a strong serif + mono accents. Framer Motion entrance. Awwwards editorial energy.
```
💡 the duotone gives cohesion even if the photos are random — ask for the duotone palette.

**2.2 — Scroll portfolio with projects** — Best for: showing work/cases.
```
Build a cinematic portfolio in Next.js + Tailwind + Framer Motion + Lenis. Dark, editorial. Sections: (1) name hero with kinetic type; (2) horizontal-scroll project gallery, each project a full-bleed image that scales on hover with a thin serif title reveal; (3) a "selected work" list with row hover that previews the project image following the cursor; (4) footer with big email CTA + grain. Smooth scroll, reduced-motion fallback, responsive.
```
💡 the "hover preview following the cursor" is the effect that makes it look like a top studio.

**2.3 — Personal brand / creator (kinetic)** — Best for: creator, consultant, personal brand.
```
Cinematic personal-brand hero, near-black, minimal. Giant kinetic serif name that subtly reacts to mouse movement (letters shift/skew), a one-line manifesto below in thin sans, and a single glowing CTA. Grain overlay, soft moving vignette, one small looping video thumbnail floating with parallax. Bold, confident, gallery-like.
```
💡 ask for "kinetic type reacting to cursor" — it's the premium detail.

**2.4 — Case study / storytelling** — Best for: a single project/case page.
```
Design a cinematic case-study page, dark editorial. Sticky large project title on the left while imagery scrolls on the right (sticky-scroll layout). Big pull-quotes in serif between image blocks, subtle parallax on each image, a results section with animated number counters, and a "next project" full-bleed CTA at the end. Film grain, generous whitespace, Framer Motion scroll animations.
```
💡 the sticky layout (fixed title + scrolling images) is what gives it magazine feel.

**2.5 — Cinematic about / contact** — Best for: closing the portfolio.
```
Create a cinematic about + contact section, near-black. Left: a duotone portrait with grain and a slow zoom. Right: a short serif bio and an oversized "Let's work together" headline that becomes a magnetic email button. Floating social links with hover glow, subtle particle background. Elegant, personal, premium.
```
💡 turn the "Let's work together" into the email button itself (more elegant).

### 3. Launch / Product Drop

**3.1 — Launch hero with countdown** — Best for: drop, launch, dated event.
```
Create a cinematic product-launch hero, near-black, high tension. Oversized serif headline "The wait is over" with a glowing animated countdown timer (days/hours/min/sec) below. A single hero product shot floating center with a rim light and slow rotation. Radial spotlight, heavy film grain, pulsing CTA "Get notified". Fonts: bold sans + serif accent. Framer Motion for the timer and entrance. Hype, premium, Awwwards.
```
💡 ask for the timer with a date configurable via variable.

**3.2 — Drop page (hype/streetwear)** — Best for: streetwear, sneaker, limited edition.
```
Build a full cinematic "drop" landing (Next + Tailwind + Framer + Lenis), dark and bold. Sections: (1) full-bleed hero with the product on a dramatic set, giant kinetic headline, "Limited drop" badge; (2) horizontal marquee of product angles; (3) sticky product showcase with scroll-zoom; (4) "sold out risk" scarcity band with counter; (5) email-capture footer with grain. Aggressive, streetwear energy, responsive.
```
💡 the marquee (running text/images) gives the hype vibe instantly.

**3.3 — Waitlist / coming soon** — Best for: pre-launch, list capture.
```
Design a cinematic "coming soon" / waitlist page, near-black minimal. Center: a giant serif brand name with a slow-shimmer gradient, a one-line teaser, and a sleek email input with a glowing "Join the waitlist" button. Ambient particle field drifting, subtle moving gradient background, film grain. Success state animates the button into a checkmark. Elegant, mysterious.
```
💡 ask for the "success state" (turns into a check) — it looks like a real product.

**3.4 — New version/feature reveal** — Best for: v2, new feature, update.
```
Create a cinematic "new version reveal" hero. Dark stage, a "v2.0" tag glowing, oversized headline, and the product UI emerging from darkness with a light sweep as it appears. Below, 3 glass feature cards animating in with staggered springs. Neon accent, film grain, scroll-triggered light sweep. Framer Motion. Feels like a keynote reveal.
```
💡 the "light sweep" across the product is the keynote effect.

**3.5 — Pre-sale / early access** — Best for: pre-sale with an offer.
```
Design a cinematic pre-order / early-access section, near-black. Left: product hero with dramatic lighting and reflection. Right: an offer card in glass with strikethrough original price, bold early-access price, a scarcity line ("first 100 only"), and a magnetic "Secure my spot" button with amber glow. Film grain, subtle confetti-free elegance. Framer Motion micro-interactions.
```
💡 price anchor (strikethrough → offer) + real scarcity converts.

### 4. Agency / Studio

**4.1 — Agency hero (statement)** — Best for: agency, creative studio.
```
Create a cinematic agency hero, near-black, bold and confident. A giant kinetic serif statement ("We build brands that move") filling the screen, a thin one-line positioning below, and a small glowing "See our work" CTA. Background: a subtle looping abstract motion or gradient. Film grain, cursor-follow highlight on the headline. Awwwards studio energy.
```
💡 a giant statement headline > a list of services in the hero.

**4.2 — Full agency site** — Best for: an entire agency site.
```
Build a full cinematic agency site (Next + Tailwind + Framer + Lenis), dark editorial. Sections: (1) statement hero with kinetic type; (2) selected work as full-bleed case tiles with hover scale + serif titles; (3) services as a scroll-pinned list that highlights row by row; (4) team/manifesto with grain; (5) big "Let's talk" CTA footer. Smooth scroll, reduced-motion fallback, responsive.
```
💡 services as a scroll-pinned list (highlighting row by row) looks like a top studio.

**4.3 — Showreel hero (background video)** — Best for: production house, motion, studio.
```
Cinematic studio showreel hero: full-viewport muted looping background video (dark, high-contrast), a heavy vignette + grain over it, oversized serif studio name centered, and a circular "Play reel" button that expands into a fullscreen video on click. Minimal glass nav. Slow, immersive, premium.
```
💡 a circular "Play reel" button that opens fullscreen is a production-house classic.

**4.4 — Cinematic services grid** — Best for: services section.
```
Design a cinematic services section, near-black. A bento grid of service cards in glass, each with a subtle icon, a serif title, and a one-line description; on hover the card lifts, glows, and reveals a short detail. One larger "flagship service" card spanning two columns with a moving gradient. Film grain, staggered entrance. Framer Motion.
```
💡 bento (cards of different sizes) is richer than a uniform grid.

**4.5 — Contact / pitch CTA** — Best for: closing an agency site.
```
Create a cinematic contact/pitch section, near-black. An oversized serif "Ready to build something unforgettable?" that becomes a magnetic email button, surrounded by floating client logos with hover glow and a subtle particle field. Grain, ambient gradient. Elegant and bold.
```
💡 turn the headline into the magnetic button itself.

### 5. E-commerce / Store

**5.1 — Single-product hero (premium)** — Best for: one hero product (perfume, gadget, sneaker).
```
Create a cinematic single-product e-commerce hero, near-black. The product floating center under a dramatic key light with soft floor reflection, oversized serif product name overlapping it, a short poetic tagline, price, and a glowing "Add to cart" button. Cursor-reactive parallax on the product, film grain, slow ambient motion. Luxury, weightless.
```
💡 product floating + floor reflection = a luxury campaign look.

**5.2 — E-commerce landing (collection)** — Best for: a full store/collection.
```
Build a full cinematic e-commerce landing (Next + Tailwind + Framer + Lenis), dark premium. Sections: (1) collection hero with looping video + serif headline; (2) product grid with hover that lifts the card and swaps to a second image; (3) "shop the look" editorial block; (4) social proof marquee; (5) footer with newsletter + grain. Fast, responsive, swappable product data.
```
💡 the hover that swaps to the product's 2nd photo is a premium-store standard.

**5.3 — Cinematic product page (PDP)** — Best for: the product detail page.
```
Design a cinematic product detail page, dark editorial. Left: sticky product gallery with zoom-on-hover and thumbnail switcher; right: serif product name, price, variant selector, and a magnetic "Add to cart". Below: a full-bleed lifestyle image, specs in glass cards, and a "you may also like" carousel. Film grain, smooth transitions. Framer Motion.
```
💡 a sticky gallery (stays fixed while you scroll the details) is premium UX.

**5.4 — Lookbook / editorial collection** — Best for: fashion, lookbook, visual catalog.
```
Create a cinematic lookbook page, dark and editorial. Full-bleed alternating image blocks with parallax, oversized serif season title, thin captions, and subtle horizontal-scroll sequences between sections. Each look has a discreet "shop this" hover tag. Grain, slow ken-burns on images, magazine layout. Framer Motion.
```
💡 alternate full-bleed image with breathing room — it becomes a fashion magazine.

**5.5 — "Shop the look" / upsell** — Best for: raising the ticket / cross-sell.
```
Design a cinematic "shop the look" / bundle section, near-black. One large lifestyle image with interactive hotspots; clicking a hotspot reveals the product in a glass card with price and add-to-cart. Below, a "complete the set" bundle with a combined price and savings badge, and a magnetic CTA. Film grain, smooth reveals. Framer Motion.
```
💡 hotspots on the image + a bundle with "savings" raise the ticket.

### 6. App / Mobile Showcase

**6.1 — App hero (floating mockup)** — Best for: mobile app, fintech, product on the phone.
```
Create a cinematic mobile-app hero, near-black. A floating iPhone mockup center-right showing the app UI, tilted in 3D with a soft glow and floating glass notification cards around it. Oversized serif headline on the left, thin subheadline, and two CTAs (App Store / Google Play badges). Cursor-reactive parallax on the phone, film grain, slow ambient gradient. Premium, weightless.
```
💡 ask for the notification cards floating with parallax — they bring the mockup to life.

**6.2 — Full app landing** — Best for: the app's entire page.
```
Build a full cinematic app landing (Next + Tailwind + Framer + Lenis), dark. Sections: (1) hero with floating phone + glow; (2) scroll-pinned feature section where the phone screen SWAPS as you scroll through features; (3) bento of benefits; (4) testimonials marquee; (5) download CTA with store badges + grain. Reduced-motion fallback, responsive, swappable screenshots.
```
💡 the phone screen changing as you scroll (scroll-pinned) is the premium app effect.

**6.3 — Download / store hero** — Best for: focus on installing the app.
```
Design a cinematic download-focused app hero, near-black. Centered giant serif value prop, a phone mockup with a glowing screen, star-rating + "50k+ downloads" social proof, and large App Store / Google Play buttons with hover glow. A subtle QR code that pulses. Film grain, ambient motion. Conversion-focused, premium.
```
💡 QR + social proof (rating/downloads) raise the install rate.

**6.4 — Feature scroll (screens changing)** — Best for: showing several app features.
```
Create a cinematic scroll-driven feature showcase for a mobile app. A sticky phone in the center; as the user scrolls, the phone screen transitions between feature screenshots with smooth crossfades, and the accompanying serif headline + description on the side change in sync. Neon accents, film grain, spring transitions. Framer Motion scroll-linked.
```
💡 sync the side text with the screen change — it looks like an Apple keynote.

**6.5 — Onboarding / how it works** — Best for: explaining the app in steps.
```
Design a cinematic "how it works" section for an app, near-black. Three numbered steps in glass cards, each with a mini phone screenshot, a serif title, and a short line; a glowing connector line animates between them on scroll. Ambient gradient, film grain, staggered entrance. Framer Motion.
```
💡 the line connecting the steps (animated on scroll) guides the eye.

### 7. Event / Conference

**7.1 — Event hero** — Best for: conference, workshop, show.
```
Create a cinematic event hero, near-black, high energy. Oversized serif event name filling the screen, date + location in thin uppercase below, an animated glow behind the title, and a bold "Get tickets" CTA. Optional looping background video of a crowd/venue with heavy vignette. Film grain, kinetic entrance. Awwwards event energy.
```
💡 date + location under the name (large) = event hierarchy.

**7.2 — Full event landing** — Best for: the event's entire page.
```
Build a full cinematic event landing (Next + Tailwind + Framer + Lenis), dark. Sections: (1) hero with event name + countdown; (2) speakers grid with hover reveal; (3) schedule/agenda as a timeline; (4) ticket tiers in glass cards with a highlighted one; (5) venue + FAQ; (6) final "Secure your seat" CTA + grain. Responsive, smooth scroll.
```
💡 a vertical timeline agenda looks organized and gives a big-event feel.

**7.3 — Speakers grid** — Best for: highlighting speakers.
```
Design a cinematic speakers section, near-black. A grid of speaker cards with duotone portraits; on hover the portrait turns full-color, lifts, and reveals name + role + talk title. One "keynote" card larger with a glow. Film grain, staggered entrance. Framer Motion.
```
💡 duotone → color on hover gives cohesion even if the photos vary.

**7.4 — Tickets / tiers** — Best for: selling tickets.
```
Create a cinematic ticket-tiers section, near-black. Three glass ticket cards (Early / Standard / VIP), the VIP elevated with an amber glow halo and "Best value" ribbon; each with perks list and a magnetic "Buy ticket" button. A scarcity line ("Early bird ends soon"). Film grain, hover lift. Framer Motion.
```
💡 scarcity (early bird running out) + a highlighted tier pushes toward VIP.

**7.5 — Countdown + registration** — Best for: closing with urgency.
```
Design a cinematic countdown + register CTA band, near-black. A large glowing countdown to the event date, an oversized serif "Don't miss it", and a magnetic "Register now" button. Floating sponsor logos, ambient particles, film grain. Framer Motion timer.
```
💡 a big countdown at the end reinforces urgency before the CTA.

### 8. Luxury / Fashion / Jewelry

**8.1 — Fashion editorial hero** — Best for: fashion, clothing brand, campaign.
```
Create a cinematic fashion editorial hero, dark and moody. A full-bleed campaign image (model/garment) bleeding to the edges with heavy grain, an oversized serif brand/campaign name overlapping it, thin uppercase season tag, and a discreet "Explore collection" CTA. Slow ken-burns on the image, cursor-follow light. Vogue-meets-Awwwards energy.
```
💡 full-bleed image + giant serif on top = a magazine cover.

**8.2 — Luxury brand landing** — Best for: a full premium brand.
```
Build a full cinematic luxury brand landing (Next + Tailwind + Framer + Lenis), dark editorial. Sections: (1) campaign hero full-bleed; (2) collection grid with elegant hover zoom; (3) brand story with sticky imagery + serif pull-quotes; (4) craftsmanship detail block with macro shots; (5) boutique/CTA footer + grain. Generous whitespace, slow motion, responsive.
```
💡 lots of breathing room + slow motion = perception of luxury (rushing is the opposite of luxury).

**8.3 — Cinematic jewelry/watch product** — Best for: jewelry, watchmaking, premium item.
```
Design a cinematic jewelry/watch product hero, near-black. The piece floating center under a single dramatic key light with sparkle highlights and soft reflection, macro-level detail, oversized serif name, poetic tagline, price, and a subtle "Acquire" button. Cursor-reactive light glint on the metal, film grain, slow rotation. Ultra-premium, weightless.
```
💡 the "glint" (cursor-reactive shine) on the metal sells the luxury.

**8.4 — Editorial collection / campaign** — Best for: a collection launch.
```
Create a cinematic collection/campaign page, dark editorial. Alternating full-bleed campaign images with parallax, oversized serif collection name, thin poetic captions, and horizontal-scroll sequences between chapters. Discreet "shop the piece" hover tags. Grain, ken-burns, magazine pacing. Framer Motion.
```
💡 treat it as "chapters" (sections with breathing room) — campaign narrative.

**8.5 — Brand story / boutique** — Best for: about / brand heritage.
```
Design a cinematic brand-story section, dark and elegant. A sticky serif chapter title on the left while archival/craft imagery scrolls on the right, large pull-quotes about heritage, an animated "since 19XX" mark, and a boutique-locator CTA at the end. Film grain, slow reveals, generous whitespace. Framer Motion.
```
💡 "since 19XX" + heritage storytelling adds perceived value.

---

## 🖼️ IMAGE prompts

**Compatible with:** Midjourney · Flux · GPT-4o/DALL·E · Sora (frames) · Leonardo · Ideogram. In Midjourney/Flux paste it with the parameters (`--ar` etc.). In GPT/DALL·E paste only the descriptive part and ask for the ratio in text. **Generate in high resolution and in the slot's ratio** (hero = 16:9 or 21:9; card = 4:5).

### 1. Hero Backgrounds (full screen)

**1.1 — Cinematic gradient mesh** — Best for: SaaS/tech hero background.
```
Abstract cinematic gradient mesh background, near-black base (#0a0a0b) with slow-flowing waves of deep amber and magenta light bleeding through darkness, soft volumetric glow, subtle film grain, heavy negative space in the center for text, moody and premium, minimal, high detail --ar 16:9 --style raw
```
💡 swap "amber and magenta" for "electric blue and cyan" (cold tech) or "emerald and gold" (luxury).

**1.2 — Fog and volumetric light** — Best for: atmospheric hero, premium brand.
```
Cinematic dark scene, thick atmospheric fog drifting through a single dramatic beam of warm light, deep shadows, dust particles floating in the light, near-black background, moody, mysterious, film still aesthetic, lots of empty dark space for a headline, grain --ar 21:9 --style raw
```
💡 the `--ar 21:9` (ultra-wide) screams "cinema" — perfect for a full-screen hero.

**1.3 — Silk / fabric waves** — Best for: an elegant background for fashion, beauty, luxury.
```
Flowing dark silk fabric waves in slow motion, deep charcoal and obsidian tones with subtle iridescent sheen catching a soft rim light, macro cinematic detail, elegant, sensual, near-black, film grain, abstract luxury background --ar 16:9 --style raw
```
💡 excellent with a single accent color (e.g. "with a single thread of gold light").

**1.4 — Dramatic sky / cosmos** — Best for: launch, vision of the future.
```
Cinematic dark sky at the edge of night, deep indigo and black with a faint aurora glow on the horizon, distant stars, subtle clouds catching the last light, vast and epic, moody, minimal, empty space for text, atmospheric grain --ar 16:9 --style raw
```
💡 "the last light" creates that dramatic gradient at the foot of the sky.

**1.5 — Dark liquid texture** — Best for: an abstract app/tech background.
```
Macro shot of dark liquid metal / oil swirling slowly, black and deep blue with metallic reflections and thin highlights of light dancing on the surface, cinematic, high detail, abstract, moody, premium background --ar 16:9 --style raw
```
💡 blur it a bit when using it as a background (CSS blur) so the text can breathe.

### 2. Product on set (hero shots)

**2.1 — Product on the dark stage** — Best for: gadget, cosmetic, bottle, object.
```
A single [PRODUCT] centered on a dark reflective stage, one dramatic key light from above creating soft falloff into black, subtle floor reflection, floating dust particles, cinematic product photography, moody, premium, shallow depth of field, film grain --ar 4:5 --style raw
```
💡 swap `[PRODUCT]` for yours (e.g. "a matte black perfume bottle"). `--ar 4:5` is ideal for a vertical card.

**2.2 — Product floating with a splash** — Best for: drink, skincare, tech.
```
[PRODUCT] floating in mid-air against a near-black background, dynamic splash of liquid / powder frozen around it, dramatic side lighting, water droplets, hyper-detailed, cinematic commercial photography, energetic yet premium, grain --ar 4:5 --style raw
```
💡 "frozen splash" freezes the motion — gives an expensive-commercial feel.

**2.3 — Product macro / detail** — Best for: watch, jewel, texture.
```
Extreme macro close-up of [PRODUCT], razor-sharp detail on texture and material, dramatic raking light revealing every surface, deep black background, bokeh, cinematic, luxurious, tactile, film grain --ar 16:9 --style raw
```
💡 macro + raking light shows the texture — it conveys quality.

**2.4 — Product in a dark lifestyle setting** — Best for: context of use, aspirational.
```
[PRODUCT] resting on a dark minimalist surface in a moody interior, warm practical light source out of frame, deep shadows, cinematic lifestyle photography, cozy yet premium, shallow focus, atmospheric haze, grain --ar 16:9 --style raw
```
💡 "practical light out of frame" (a lamp/window out of shot) creates believable light.

### 3. Abstract / 3D render

**3.1 — 3D glass shape** — Best for: tech/SaaS hero, a floating element.
```
Abstract 3D glass shape floating in dark space, translucent frosted material with chromatic dispersion (subtle rainbow refraction) on the edges, soft studio lighting, iridescent, weightless, octane render, cinematic, near-black background, high detail --ar 16:9 --style raw
```
💡 "chromatic dispersion" is the rainbow on the glass edges — the premium touch of the moment.

**3.2 — Liquid metal / chrome** — Best for: a bold brand, fashion, futuristic tech.
```
Abstract liquid chrome blob morphing in dark space, mirror-polished metallic surface reflecting a moody environment, dramatic rim lighting, smooth organic form, futuristic, octane render, cinematic, black background --ar 16:9 --style raw
```
💡 chrome reflects the environment — ask for "reflecting amber light" so it matches your palette.

**3.3 — Particles / data dust** — Best for: AI, data, tech.
```
Millions of glowing particles forming an abstract flowing shape in dark space, deep blue and cyan light, depth of field with bokeh particles in foreground, sense of intelligence and motion, cinematic, near-black, high detail --ar 16:9 --style raw
```
💡 perfect for an AI site — it conveys "processing" without the robot cliché.

**3.4 — Topographic ripple / lines** — Best for: subtle background, data section.
```
Abstract topographic wireframe landscape made of thin glowing lines, dark background, subtle gradient from deep purple to black, elegant depth and perspective, minimal, futuristic, cinematic, grain --ar 16:9 --style raw
```
💡 ideal as a section background (not the hero) — subtle, doesn't fight the text.

### 4. Textures & Overlays

**4.1 — Film grain / film texture** — Best for: an overlay on top of everything.
```
Fine analog film grain texture, monochrome, subtle, high resolution, seamless, dark, authentic 35mm photographic noise --ar 16:9
```
💡 use it as a layer with `mix-blend-mode: overlay` and low opacity (~8%).

**4.2 — Light leak** — Best for: a warm overlay in the hero corner.
```
Cinematic light leak overlay, warm amber and orange glow bleeding from one corner into black, organic lens flare, soft, analog film aesthetic, high resolution --ar 16:9
```
💡 put it in the hero corner with `blend: screen` — it adds warmth and life.

**4.3 — Bokeh / defocused lights** — Best for: a section background, depth.
```
Defocused bokeh lights on a near-black background, warm golden circles of light out of focus, cinematic depth, dreamy, atmospheric, minimal, grain --ar 16:9 --style raw
```
💡 a good background for testimonials/CTA (it already comes defocused).

**4.4 — Material texture (dark concrete/marble)** — Best for: a tactile background, luxury.
```
Dark textured surface, black marble with subtle grey veining / raw concrete, dramatic side light grazing the surface revealing texture, moody, premium, seamless, high detail macro --ar 16:9 --style raw
```
💡 real material gives "weight" and sophistication.

### 5. Human / Editorial

**5.1 — Dramatic cinematic portrait** — Best for: personal brand, about, team, fashion.
```
Cinematic editorial portrait, subject half in shadow with a single dramatic warm key light (Rembrandt lighting), deep black background, intense mood, shallow depth of field, film grain, shot on 85mm, magazine cover quality --ar 4:5 --style raw
```
💡 "Rembrandt lighting" = that classic half-face light. Always ask for it in a portrait.

**5.2 — Silhouette / backlight** — Best for: aspirational, mysterious, storytelling.
```
Cinematic silhouette of a person against a glowing dark background, strong backlight creating a rim of light around the figure, atmospheric haze, moody, minimal, mysterious, film still, lots of negative space --ar 16:9 --style raw
```
💡 a silhouette avoids the "generic AI face" and looks elegant.

**5.3 — Hands / detail in action** — Best for: craftsmanship, product in use, "handmade".
```
Cinematic close-up of hands [ACTION: holding a product / crafting / typing], dramatic warm side light, dark background, shallow focus, tactile detail, moody, authentic, film grain --ar 16:9 --style raw
```
💡 hands in action tell a story better than a face — and they're easier to nail in AI.

**5.4 — Crowd / event with atmosphere** — Best for: event, show, community.
```
Cinematic wide shot of a crowd at a night event, stage lights and haze cutting through darkness, silhouettes with glowing rim light, energetic yet moody, bokeh lights, film grain, epic atmosphere --ar 21:9 --style raw
```
💡 haze (smoke) + stage light = an expensive-event atmosphere instantly.

### 6. Environment / Landscape

**6.1 — Epic landscape at blue hour** — Best for: travel, outdoor, aspirational.
```
Epic cinematic landscape at blue hour, dramatic mountains / coastline silhouetted against a deep moody sky, faint warm glow on the horizon, atmospheric fog in the valleys, vast and quiet, film still, grain --ar 21:9 --style raw
```
💡 "blue hour" (not golden hour) keeps everything dark and cinematic.

**6.2 — Dramatic architectural interior** — Best for: real estate, design, architecture.
```
Cinematic architectural interior, minimalist dark space with a single shaft of light entering through a large window, dramatic shadows, concrete and glass, moody, empty, elegant, atmospheric haze, film grain --ar 16:9 --style raw
```
💡 empty space + a shaft of light = sophistication and room for the text.

**6.3 — Urban street at night** — Best for: streetwear, urban brand, music.
```
Cinematic empty city street at night in the rain, neon signs reflecting on wet asphalt, moody teal and orange color grade, atmospheric fog, dramatic, Blade Runner aesthetic, film grain --ar 16:9 --style raw
```
💡 "teal and orange color grade" is the cinema palette par excellence.

---

## ✍️ COPY prompts

**Compatible with:** ChatGPT · Claude · Gemini. Paste the prompt, change the `[BRACKET]` for your context, and ask for 5–10 options. **Golden rule:** talk about the customer's result, not your feature.

### 1. Headlines

**1.1 — Result headline** — Best for: the hero of any product/service.
```
You are a premium direct-response copywriter. My product is [PRODUCT] and it helps [AUDIENCE] to [DESIRED RESULT]. Write 10 short headlines (max 8 words) for the hero of a cinematic site — confident, direct tone, no clichés, no "revolutionize". Each one focused on the result or the transformation. English.
```
💡 ask for "max 8 words" — a short hero headline hits harder and fits the giant serif.

**1.2 — Provocative / tension headline** — Best for: grabbing attention, breaking an objection.
```
Write 10 provocative headlines for my site's hero about [PRODUCT/AUDIENCE]. Each must create tension, contradict common sense, or point at the pain of [PROBLEM] — so the person stops to read. Short, sharp, without offending. English.
```
💡 a tension headline + a subheadline that resolves it = a combo that stops the scroll.

**1.3 — "New category" headline** — Best for: positioning yourself as unique.
```
My product is [PRODUCT]. I want to position myself as my own category, not "just another [COMPETITOR]". Write 8 headlines that name/hint at a new category or a new way of doing [ACTIVITY]. Confident, premium, English.
```
💡 "the most X way to Y" is a category structure that always works.

### 2. Subheadlines

**2.1 — Subheadline that explains in 1 line** — Best for: below the headline in the hero.
```
My headline is "[HEADLINE]". Write 8 subheadlines of 1–2 lines that explain, in simple language, WHAT [PRODUCT] is, FOR WHOM, and the main benefit — without repeating the headline's words. Clear, premium tone. English.
```
💡 the subheadline answers "ok, but what is this?" that the headline left hanging.

**2.2 — Subheadline with proof/number** — Best for: giving credibility up top.
```
Write 6 subheadlines for the hero of [PRODUCT] that include a concrete proof: a number, a result, or a milestone (e.g. "used by X", "in Y days"). Use this real data: [YOUR DATA]. Short, confident, English.
```
💡 a specific number ("in 1 day") converts more than something vague ("fast").

### 3. CTAs

**3.1 — Main CTA** — Best for: the hero and pricing button.
```
Write 12 button texts (CTAs) for [PRODUCT]. Short (2–4 words), in first person when it makes sense ("I want my X"), focused on action + benefit, avoiding "Submit" / "Learn more". English.
```
💡 test "Start now" vs "I want [result]" — first person usually wins.

**3.2 — Microcopy under the button** — Best for: killing the last objection at the click.
```
Write 8 short microcopy lines (1 line) to place under the CTA button of [PRODUCT], reducing risk/friction (guarantee, "no card", "instant access"). Adapt to: [YOUR CONTEXT]. English.
```
💡 "instant access" and "guarantee" under the button increase the click.

### 4. Body sections

**4.1 — Features → benefit** — Best for: the "what you get" section.
```
I have these features for [PRODUCT]: [LIST]. Rewrite each as a benefit block: a short title (result for the customer) + 1 supporting sentence. Translate function → transformation. Premium tone, English.
```
💡 paste your raw features — the AI turns "export PDF" into "take your work anywhere".

**4.2 — "How it works" section (3 steps)** — Best for: reducing the sense of complexity.
```
Explain how [PRODUCT] works in exactly 3 simple steps. Each step: an action verb in the title + 1 sentence. Make it feel easy and fast, without lying. English.
```
💡 3 steps is the magic number — it looks simple and complete.

**4.3 — "About / story" section** — Best for: creating connection.
```
Write a short "about" section (100–140 words) for the site of [PRODUCT/BRAND]. Context: [YOUR STORY]. Human and confident tone, starting with a real tension or reason, ending on the mission. No corporate cliché. English.
```
💡 start with the "why it exists" — the story sells more than the description.

**4.4 — Social proof / testimonials** — Best for: the credibility section.
```
Write 6 realistic testimonials for [PRODUCT], each focused on a different benefit and written the way a real person would speak (with a specific detail). Brand [NAME] and [ROLE]. English.
```
💡 use it as a structure/example — replace it with real testimonials before publishing.

### 5. Pricing, FAQ and closing

**5.1 — Pricing copy** — Best for: the plans/pricing section.
```
My price is [PRICE] for [PRODUCT]. Write: (1) a section title that anchors value, (2) 3 bullets of what's included (benefit), (3) a sentence that shrinks the price (e.g. "less than a coffee a day"). Confident, English.
```
💡 anchor against something expensive ("less than 1 hour of a designer") before the price.

**5.2 — FAQ that breaks objections** — Best for: frequently asked questions.
```
List the 8 main objections/doubts someone has before buying [PRODUCT] for [AUDIENCE]. For each, write the question the way the customer would ask it + a short, honest, reassuring answer. English.
```
💡 the FAQ isn't a technical doubt — it's an objection in disguise. Treat it as selling.

**5.3 — Final CTA block** — Best for: the last section before the footer.
```
Write the closing block of the [PRODUCT] site: a strong title that restates the main promise, 1 reinforcing line, and a CTA. It should feel like "now is the moment". Short, premium, English.
```
💡 the final CTA repeats the hero's promise — it closes the loop.

### 6. Extras missing from every site

**6.1 — Honest urgency**
```
Write 5 urgency/scarcity lines for [PRODUCT] that are TRUE in my case: [CONTEXT: spots, deadline, bonus, price going up]. Nothing fake. English.
```
💡 real urgency converts; fake urgency burns the brand.

**6.2 — Meta title + description (SEO)**
```
Write 3 options for a meta title (max 60 characters) and meta description (max 155) for the home of [PRODUCT], with the keyword [KEYWORD] and a CTA. English.
```
💡 it's the text that appears in Google — include the benefit + the word they search for.

**6.3 — Delivery/welcome email**
```
Write a short welcome/delivery email for whoever bought [PRODUCT]: thank them, deliver the access [LINK], give the first step to use it, and leave a contact channel. Human and upbeat, no filler. English.
```
💡 a clear first step in the email reduces refunds and support.

**Copy checklist before publishing:** does the headline talk about the result? · is it clear what it is in 5s? · does every button say action+benefit? · is there proof (number/testimonial/guarantee)? · does the FAQ break objections? · did you read it out loud?

---

## 🧬 The Formula — create your own prompts

A prompt bank is great — but the real power is **knowing how to build your own**. After this section, you generate a cinematic prompt for anything, instantly.

### The SITE formula (save it)

Every cinematic site prompt has **6 blocks**, in this order:

1. **What** — What piece is it? ("SaaS hero", "pricing section")
2. **Structure** — What's inside and where (e.g. "serif title on the left, glass card on the right")
3. **Style / DNA** — The cinematic look (near-black, dramatic light, film grain, giant serif)
4. **Motion** — How it animates (staggered fade-in, parallax on scroll)
5. **Stack** — What to build it with (Next.js + Tailwind + Framer Motion)
6. **Reference** — The quality level (Awwwards Site of the Day level)

### The cinematic DNA (pick 3–5 and put them in the Style block)

- **Color:** near-black / dark mode (#0a0a0b), 1 single accent color
- **Light:** dramatic lighting, single key light, volumetric glow, rim light
- **Depth:** depth, parallax, shallow depth of field, layers
- **Typography:** oversized serif display, tight leading, thin supporting sans
- **Texture:** film grain, subtle noise, vignette
- **Atmosphere:** haze, fog, dust particles, mood
- **Finish:** glassmorphism, soft shadows, glow, premium

### The 3 levels of tuning

1. **Change the palette** → changes the vibe. `amber→magenta` (creative) · `blue→cyan` (tech) · `emerald→gold` (luxury) · `teal→orange` (cinema).
2. **Change the motion** → changes the feel. "scroll-pinned" (immersive) · "kinetic type" (bold) · "slow ken-burns" (elegant).
3. **Change the reference** → changes the ceiling. "Awwwards" · "Apple product page" · "editorial magazine" · "Blade Runner".

### Example, built in front of you (coffee brand)

**[What]** hero for a premium coffee brand · **[Structure]** centered serif name, macro photo of the bean in the background, single CTA · **[Style]** near-black, warm raking light, film grain · **[Motion]** fade-in + ken-burns · **[Stack]** Next + Tailwind + Framer · **[Ref]** Awwwards, coffee magazine.

**Final prompt (30 seconds to build it):**
```
Create a full-viewport cinematic hero for a premium specialty coffee brand. Oversized serif brand name centered, a macro photo of coffee beans as a dark background, single CTA below. Near-black palette, warm raking light grazing the beans, film grain, vignette. Slow fade-in on load and a subtle ken-burns zoom on the photo. Next.js + Tailwind + Framer Motion. Awwwards-grade, editorial coffee-magazine energy.
```

### IMAGE formula (bonus)

```
[SUBJECT] + [ACTION/POSE] + [LIGHT] + [ENVIRONMENT/BACKGROUND] + [STYLE] + [RATIO --ar]
```
💡 always end with **where the text goes** ("negative space for a headline") and the **ratio** (`--ar 16:9` hero, `4:5` card).

### COPY formula (bonus)

```
[ROLE: premium copywriter] + [PRODUCT + AUDIENCE + RESULT] + [WHAT TO WRITE] + [FORMAT/LIMIT] + [TONE] + [LANGUAGE]
```
💡 the limit (number of options + length) and the tone are what separate good copy from generic copy.

### The 5 mistakes that ruin a prompt

1. **Too vague** ("make me a pretty site") — give structure and DNA.
2. **Too many things** in one prompt — one piece at a time.
3. **No palette** — fix 1 accent and repeat it.
4. **No reference** — always cite a level ("Awwwards").
5. **Accepting the 1st version** — the gold is in the iteration.

**Keep just this:** What → Structure → DNA → Motion → Stack → Reference. Knowing the formula, the bank is your starting point — and you are the director.

---
---

# Course: From Figma to Live Website — with Claude's MCP

Take any Figma design and put it online as a professional website, with your own domain — without being a programmer. Claude + the Figma MCP read the design and write the code for you.

**The path:** Figma → (Claude's MCP transcribes it into code) → run locally → GitHub → Vercel → domain.

## What is the "Figma MCP" (in 30 seconds)

MCP is a "bridge" that connects Claude to external tools. The Figma MCP lets Claude see your design (layout, colors, fonts, spacing) and write code faithful to it — instead of you describing everything by hand.

There are 2 versions — and one works even on free Figma:

| Version | Address | Figma plan | Recommended |
| --- | --- | --- | --- |
| Remote MCP | `mcp.figma.com/mcp` | All — even free ✅ | YES |
| Local MCP (desktop) | `127.0.0.1:3845/mcp` | Dev/Full seat only (paid) | Only if already paid |

In this course we use the remote MCP — it works for everyone.

## Module 0 — What you'll need (almost all free)

- Claude with Claude Code (terminal) or the extension in VS Code / Cursor
- Figma account (any plan, even free)
- GitHub account (to store the code) — free
- Vercel account (to publish) — free
- (Optional) a domain (yoursite.com) — ~$10–12 USD/year

Create all 4 accounts before you start. Takes 10 minutes.

## Module 1 — Connect the Figma MCP in Claude

1. Open Claude Code in the folder where you want the project (or Claude in Cursor/VS Code).
2. Add the Figma remote MCP pointing to `https://mcp.figma.com/mcp` — Claude walks you through the login.
3. Log in to Figma when prompted (browser authorization).
4. Confirm: ask "can you access my Figma through the MCP?"

Plan B (works almost as well): send screenshots of the design + the frame link. Fidelity drops a bit, but it gets the job done.

## Module 2 — Bring the design into Claude

1. In Figma, open the frame that will become the site → Copy the link (Share → Copy link).
2. In Claude, paste it and ask:
   ```
   Use the Figma MCP to get the design context of this frame: read layout, colors, fonts and spacing, and list the section structure before coding.
   ```
3. Claude uses the `get_design_context` and `get_code` tools to read the design and list the sections. Review it before moving on.

💡 Pro-tip: ask it to extract the exact colors and fonts ("list the color and typography tokens"). That's what guarantees fidelity.

## Module 3 — Transcribe the design into code

1. Ask for the base:
   ```
   Create a Next.js + Tailwind + Framer Motion project, clean and ready to deploy on Vercel.
   ```
2. Transcribe section by section (not all at once):
   ```
   Using the Figma design you accessed via the MCP, generate the HERO code with fidelity: same colors, fonts, sizes, spacing and positions. Images as placeholders. React + Tailwind component.
   ```
3. Repeat for features, pricing, testimonials, footer.
4. Ask for the animations:
   ```
   Add a staggered fade-in entrance and subtle parallax on scroll, respecting prefers-reduced-motion.
   ```

💡 Pro-tip: 1 section at a time + review the preview. It's faster to fix than to redo everything.

## Module 4 — Run locally and refine

1. Ask: "how do I run this project locally?" → Claude gives you `npm install` + `npm run dev`.
2. Open localhost and compare it side by side with Figma.
3. Adjust by chatting: "the title is smaller than in the design", "increase the spacing", "the button color doesn't match".
4. Swap the placeholder images for yours → the `public/` folder.

## Module 5 — Save to GitHub

```
Initialize git and push this project to a new repository on my GitHub.
```

Why: GitHub keeps the history (if it breaks, you roll back) and it's where Vercel pulls from to publish.

## Module 6 — Publish on Vercel

1. Go to vercel.com → Add New → Project.
2. Import the GitHub repository.
3. Vercel detects Next.js automatically → Deploy.
4. In ~1 minute the link appears: `your-project.vercel.app`.

Automatic forever: every change you push to GitHub, Vercel republishes on its own.

## Module 7 — Your own domain (exact values)

1. Buy a domain (Namecheap, GoDaddy or Hostinger for a .com).
2. In Vercel: Project → Settings → Domains → Add → type `yoursite.com`.
3. Choose one way to point it:

| Method | What to do |
| --- | --- |
| A — Nameservers (easy) | Change the nameservers in your domain panel to Vercel's: `ns1.vercel-dns.com` and `ns2.vercel-dns.com`. |
| B — DNS records | Root domain → A record = `76.76.21.21` · `www` → CNAME record = the `<unique>.vercel-dns.com` value Vercel shows you. |

Save and wait for it to propagate (minutes to hours). Vercel turns on automatic HTTPS.

**Rule:** root domain = A record; `www` = CNAME record. Don't swap them.

## Module 8 — Common problems (and the fix)

| Problem | Fix |
| --- | --- |
| Claude can't access Figma | Reconnect the remote MCP and confirm the login on the correct account. |
| The code errored when running | Paste the error back to Claude: "I got this error, fix it". |
| It came out different from the design | Ask it to re-read the design context and adjust color/font/spacing. |
| The image disappears on deploy | Put it in `public/` and use the path `/image.webp`. |
| The build failed on Vercel | Open the build logs, copy the error, paste it into Claude. |
| The domain won't connect | Check A = `76.76.21.21` (root) and CNAME (www); wait for it to propagate. |

## 🔑 The key prompts (copy and use)

- **Read design:** `Use the Figma MCP to get the design context of this frame; list sections, colors and fonts before coding.`
- **Base:** `Create a Next.js + Tailwind + Framer Motion project ready for Vercel.`
- **Transcribe a section:** `Generate the code for section [X] faithful to Figma: colors, fonts, sizes, spacing and positions.`
- **Animate:** `Add a staggered fade-in and subtle parallax, respecting reduced-motion.`
- **Fix:** `I got this error: [paste]. Fix it.`

**Summary:** the Figma MCP reads your design and writes the code → you refine by chatting → GitHub stores it → Vercel publishes → domain (A `76.76.21.21` / CNAME `www`). From design to live website, without coding.
