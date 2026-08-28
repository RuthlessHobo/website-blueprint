# public/media

Empty on purpose. This is where the site's photography lives once it is
self-hosted rather than pulled from the generator's CDN.

Two ways to fill it:

```bash
# a) Localise the AI-generated placeholders
./scripts/fetch-media.sh

# b) Or just drop REAL photographs in, under these exact names
```

| Filename | What it should show | Shape |
| --- | --- | --- |
| `hero-courtyard.png` | The cottages / courtyard, ideally at dusk with lights on | 16:9 |
| `suite-garden.png` | The Garden Suite bedroom | 4:5 |
| `suite-courtyard.png` | The Courtyard Suite bedroom | 4:5 |
| `suite-loft.png` | The Loft Suite bedroom | 4:5 |
| `kitchenette.png` | A suite kitchenette | 4:5 |
| `bathroom.png` | A guest bathroom | 4:5 |
| `breakfast.png` | Breakfast laid out on a patio | 16:9 |
| `courtyard-evening.png` | Garden / braai area in the evening | 16:9 |
| `lounge.png` | A suite's lounge area | 16:9 |
| `entrance.png` | A private front door / garden path | 16:9 |
| `linen.png` | Close detail — linen, texture, a small still life | 16:9 |
| `desk.png` | The work desk in a suite | 4:5 |
| `hero-loop.mp4` | Short ambient loop of the garden. Optional | 16:9 |

Then:

```bash
NEXT_PUBLIC_MEDIA_BASE=/media/ npm run build:static
```

**Also rewrite the `alt` text** for each one in `lib/media.ts` — those strings
currently describe the placeholder images, and a screen reader will read them
out as fact.

Keep files under ~400 KB each. `.jpg` is fine; change the extension in
`lib/media.ts` to match if you do.
