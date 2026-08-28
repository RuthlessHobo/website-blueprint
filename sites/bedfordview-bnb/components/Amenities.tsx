import { Reveal } from "@/components/Reveal";
import { Eyebrow, Section, SectionTitle } from "@/components/Section";
import { AMENITIES } from "@/lib/content";

/**
 * What's in every suite.
 *
 * Deliberately NOT cards. Eight boxed tiles would put eight borders and eight
 * shadows on one screen and turn a calm page into a dashboard; a hairline rule
 * above each item does the same grouping job with a fraction of the noise
 * (blueprint §5 — fill, then shadow, and only then a border).
 */
export function Amenities() {
  return (
    <Section id="amenities">
      <Reveal>
        <Eyebrow>What&rsquo;s included</Eyebrow>
        <SectionTitle className="max-w-[20ch]">
          The things that decide a long stay.
        </SectionTitle>
      </Reveal>

      <div className="mt-6 grid gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
        {AMENITIES.map((item, i) => (
          <Reveal key={item.title} delay={(i % 4) * 0.06}>
            <div className="border-t border-hairline pt-2">
              <span aria-hidden className="block h-1 w-1 bg-accent" />
              <h3 className="mt-2 font-display text-h3 font-normal">
                {item.title}
              </h3>
              <p className="mt-1 text-small text-muted">{item.copy}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
