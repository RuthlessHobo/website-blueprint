import { Figure } from "@/components/Figure";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, SectionTitle } from "@/components/Section";
import type { MEDIA } from "@/lib/media";

/**
 * The gallery. Deliberately asymmetric — an even grid of identical thumbnails
 * reads as a catalogue; uneven spans read as an edit someone made.
 *
 * Every cell in a row carries the SAME aspect ratio, so a row's height is set
 * by the grid and not by whichever photograph happens to be tallest. Swap any
 * image for a real one and the layout does not move.
 */
const PLATES = [
  { asset: "courtyardEvening", span: "lg:col-span-7", ratio: "aspect-16/10" },
  { asset: "kitchenette", span: "lg:col-span-5", ratio: "aspect-16/10" },
  { asset: "bathroom", span: "lg:col-span-5", ratio: "aspect-16/10" },
  { asset: "breakfast", span: "lg:col-span-7", ratio: "aspect-16/10" },
  { asset: "lounge", span: "lg:col-span-7", ratio: "aspect-16/10" },
  { asset: "desk", span: "lg:col-span-5", ratio: "aspect-16/10" },
  { asset: "linen", span: "lg:col-span-12", ratio: "aspect-16/10 lg:aspect-[21/6]" },
] as const;

export function Gallery() {
  return (
    <section id="gallery" className="px-3 py-8 md:px-6 md:py-12">
      <div className="mx-auto w-full max-w-(--container-page)">
        <Reveal>
          <Eyebrow>The property</Eyebrow>
          <SectionTitle className="max-w-[18ch]">
            A walk around the garden.
          </SectionTitle>
        </Reveal>

        <div className="mt-6 grid gap-2 lg:grid-cols-12">
          {PLATES.map((plate, i) => (
            <Reveal
              key={plate.asset}
              delay={(i % 2) * 0.08}
              className={plate.span}
            >
              <Figure
                asset={plate.asset as keyof typeof MEDIA}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={`rounded-md shadow-sm ${plate.ratio}`}
              />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="rule-botanical mt-8" />
        </Reveal>
      </div>
    </section>
  );
}
