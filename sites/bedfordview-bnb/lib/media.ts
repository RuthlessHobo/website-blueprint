/**
 * Media manifest — every image on the site, in one place.
 *
 * IMPORTANT: these are AI-generated PLACEHOLDER photographs, made to prove the
 * layout and set the tone. They are not the property. Replace every one of them
 * with real photography of the suites before this site goes anywhere near a
 * guest — authentic property photos are the single biggest trust signal a B&B
 * website has, and generic imagery is the fastest way to lose a booking.
 *
 * Assets are referenced from the generator's CDN by default so the mockup runs
 * with nothing to download. To self-host them (which you MUST do before
 * launch — a third-party CDN URL is not a permanent home):
 *
 *   ./scripts/fetch-media.sh          # downloads into public/media/
 *   NEXT_PUBLIC_MEDIA_BASE=/media/    # then set this and rebuild
 *
 * Dimensions are the generated aspect ratio, not measured pixels. next/image
 * uses them to reserve space before the file lands, which is what keeps CLS at
 * zero (knowledge/performance/reserve-image-space.md) — the ratio is what
 * matters, and the ratio is correct.
 */

const CDN =
  "https://d8j0ntlcm91z4.cloudfront.net/user_3FYEYyb5jnJh2QZBvL0VhCT8Pb9/";

/** Override with NEXT_PUBLIC_MEDIA_BASE=/media/ once fetch-media.sh has run. */
const BASE = process.env.NEXT_PUBLIC_MEDIA_BASE ?? CDN;
const LOCAL = BASE !== CDN;

export type Asset = {
  /** Filename on the generator CDN. */
  readonly remote: string;
  /** Filename once localised into public/media/. */
  readonly local: string;
  readonly width: number;
  readonly height: number;
  /** Always written for a screen reader, never left to the filename. */
  readonly alt: string;
};

export function src(asset: Asset): string {
  return BASE + (LOCAL ? asset.local : asset.remote);
}

const WIDE = { width: 1920, height: 1080 } as const; // 16:9
const TALL = { width: 1600, height: 2000 } as const; // 4:5

export const MEDIA = {
  heroCourtyard: {
    remote: "hf_20260828_094537_b4ecb6b0-332d-4aff-91ef-d525c71874a8.png",
    local: "hero-courtyard.png",
    ...WIDE,
    alt: "The guest cottages at dusk, lamplight in the windows and a paved courtyard under a jacaranda.",
  },
  suiteGarden: {
    remote: "hf_20260828_094538_b039d86a-4b18-426d-9466-17f315052abb.png",
    local: "suite-garden.png",
    ...TALL,
    alt: "The Garden Suite bedroom: king bed in white linen, sage throw, rattan pendant and a garden-facing window.",
  },
  suiteCourtyard: {
    remote: "hf_20260828_094538_bad952cd-1dd5-4425-b132-2c785a9d1e0c.png",
    local: "suite-courtyard.png",
    ...TALL,
    alt: "The Courtyard Suite: queen bed and a linen armchair beside sliding doors onto a private paved courtyard.",
  },
  suiteLoft: {
    remote: "hf_20260828_094537_5c130fba-c998-4a52-9dad-a10746275241.png",
    local: "suite-loft.png",
    ...TALL,
    alt: "The Loft Suite under a pitched ceiling with white beams and a dormer window looking into the treetops.",
  },
  kitchenette: {
    remote: "hf_20260828_094537_88be16a9-2b6a-4bdb-afb3-10acb45ce290.png",
    local: "kitchenette.png",
    ...TALL,
    alt: "A private kitchenette with sage cabinetry, stone worktop, brass tap, bar fridge and a two-plate hob.",
  },
  bathroom: {
    remote: "hf_20260828_094537_e265e3a1-2333-40ea-bd6d-6deaaa447bd4.png",
    local: "bathroom.png",
    ...TALL,
    alt: "A guest bathroom with a frameless walk-in shower, brass rainfall fittings and an oak vanity.",
  },
  breakfast: {
    remote: "hf_20260828_094537_04aae4f6-2047-42c2-8a23-5c66887c6b2c.png",
    local: "breakfast.png",
    ...WIDE,
    alt: "Breakfast laid on a small table on a shaded patio, dappled morning light across the paving.",
  },
  courtyardEvening: {
    remote: "hf_20260828_094537_0aeab84b-9c73-49bc-82ed-43bee9afdf09.png",
    local: "courtyard-evening.png",
    ...WIDE,
    alt: "The garden courtyard at dusk, a built-in braai with glowing coals and festoon lights overhead.",
  },
  lounge: {
    remote: "hf_20260828_094537_131bbe05-ee66-4931-b5a4-11b0b1faec23.png",
    local: "lounge.png",
    ...WIDE,
    alt: "A private lounge area with an oatmeal linen sofa, oak coffee table and doors onto the garden.",
  },
  entrance: {
    remote: "hf_20260828_094537_d032f766-eb68-404c-8dde-eadc0d32ddea.png",
    local: "entrance.png",
    ...WIDE,
    alt: "A paved path through clipped lawn and lavender leading to a guest cottage's own front door.",
  },
  linen: {
    remote: "hf_20260828_094536_8e097292-054b-4159-896b-d77a659ba299.png",
    local: "linen.png",
    ...WIDE,
    alt: "Close detail of crisp white bed linen turned down over a sage waffle-weave throw.",
  },
  desk: {
    remote: "hf_20260828_094537_cdc9af2a-fbd7-4289-b1f0-aa85b5baaeec.png",
    local: "desk.png",
    ...TALL,
    alt: "A slim oak desk beneath a window, set up to work from, with a brass lamp and a tidy power point.",
  },
} as const satisfies Record<string, Asset>;

/**
 * The ambient hero loop. Layered OVER the poster image, never instead of it —
 * if the file is slow, blocked, or the guest is on a metered phone connection,
 * the poster still carries the hero (and reduced-motion never loads it at all).
 */
export const HERO_VIDEO = {
  remote: "hf_20260828_094933_c5730b2c-ae9f-42df-b563-e68078fa2638.mp4",
  local: "hero-loop.mp4",
} as const;

export function heroVideoSrc(): string | null {
  return BASE + (LOCAL ? HERO_VIDEO.local : HERO_VIDEO.remote);
}
