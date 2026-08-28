import { Figure } from "@/components/Figure";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, Section, SectionTitle } from "@/components/Section";

/**
 * The one thing this property has that a hotel does not, said plainly and
 * early: the units are whole homes, not rooms in someone else's house.
 */
export function House() {
  return (
    <Section id="house">
      <div className="grid items-center gap-6 md:grid-cols-2 md:gap-8">
        <Reveal>
          <Eyebrow>The house</Eyebrow>
          <SectionTitle>
            Not a room in someone&rsquo;s house.
            <span className="italic text-muted"> A home of your own.</span>
          </SectionTitle>
          <div className="measure mt-3 space-y-2 text-body text-muted">
            <p>
              Bedfordview B&amp;B is three self-contained one-bedroom clusters
              set in a walled garden — each with its own front door, its own
              kitchen, its own bathroom and its own parking bay. Nothing is
              shared. You let yourself in, and the rest of the stay is yours.
            </p>
            <p>
              It suits the people this suburb actually attracts: someone in for
              a week of meetings who is tired of hotel breakfasts, a family
              between houses, a contractor on a three-month placement, a
              traveller with a 6am flight who wants fifteen quiet minutes of
              highway rather than an airport hotel.
            </p>
            <p>
              James and Barbara live on the property. You will meet them when
              you arrive and then only when you want to.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Figure
            asset="entrance"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="rounded-lg shadow-md"
          />
        </Reveal>
      </div>
    </Section>
  );
}
