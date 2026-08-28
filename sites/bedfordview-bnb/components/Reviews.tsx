import { Reveal } from "@/components/Reveal";
import { Eyebrow, Section, SectionTitle } from "@/components/Section";
import { REVIEWS } from "@/lib/content";

/**
 * Guest reviews.
 *
 * ⚠️  The quotes in lib/content.ts are SAMPLES, and they are labelled as such
 * on the page on purpose. Publishing invented reviews as real ones is
 * misrepresentation, not placeholder copy — swap in genuine Google or
 * Booking.com reviews before launch and delete the "Sample review" label with
 * them.
 */
export function Reviews() {
  return (
    <Section id="reviews" tone="sage">
      <Reveal>
        <Eyebrow>Guests</Eyebrow>
        <SectionTitle className="max-w-[20ch]">
          The same people keep coming back.
        </SectionTitle>
      </Reveal>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {REVIEWS.map((review, i) => (
          <Reveal key={review.quote} delay={i * 0.08}>
            <figure className="flex h-full flex-col border-t border-hairline pt-3">
              <span aria-hidden className="font-display text-h1 leading-none text-accent/40">
                &ldquo;
              </span>
              <blockquote className="mt-1 flex-1 font-display text-h3 font-light text-ink-soft">
                {review.quote}
              </blockquote>
              <figcaption className="mt-3 text-label uppercase text-muted">
                {review.attribution}
                <span className="mt-1 block normal-case tracking-normal text-small text-accent-deep">
                  {review.context}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
