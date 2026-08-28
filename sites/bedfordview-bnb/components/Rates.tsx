import { Reveal } from "@/components/Reveal";
import { Eyebrow, Section, SectionTitle } from "@/components/Section";
import { INCLUDED, STAY_TIERS, SUITES, rand } from "@/lib/content";

const FROM = Math.min(...SUITES.map((s) => s.rate));

/**
 * Rates. Not a SaaS pricing table — a guest is choosing a length of stay, not
 * a feature tier, so the axis is nights and the discount is the story.
 */
export function Rates() {
  return (
    <Section id="rates">
      <Reveal>
        <Eyebrow>Rates &amp; stays</Eyebrow>
        <SectionTitle className="max-w-[20ch]">
          From {rand(FROM)} a night. Less if you stay.
        </SectionTitle>
      </Reveal>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {STAY_TIERS.map((tier, i) => (
          <Reveal key={tier.label} delay={i * 0.08}>
            <div
              className={`flex h-full flex-col rounded-lg p-4 transition-shadow duration-(--duration-ui) ease-signature ${
                tier.discount
                  ? "bg-sage shadow-md"
                  : "border border-hairline shadow-sm hover:shadow-md"
              }`}
            >
              <h3 className="font-display text-h2 font-light">{tier.label}</h3>
              <p className="mt-1 text-label uppercase text-muted">
                {tier.qualifier}
              </p>
              <div className="mt-3">
                {!tier.discount && (
                  <span className="block text-small text-muted">from</span>
                )}
                <p className="font-display text-h1 font-normal text-ink">
                  {tier.discount ?? rand(FROM)}
                </p>
                {!tier.discount && (
                  <span className="block text-small text-muted">per night</span>
                )}
              </div>
              <p className="mt-2 text-small text-muted">{tier.note}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-6 grid gap-3 border-t border-hairline pt-4 md:grid-cols-2">
          <div>
            <h3 className="font-display text-h3 font-normal">
              Every rate includes
            </h3>
            <ul className="mt-2 space-y-1">
              {INCLUDED.map((item) => (
                <li key={item} className="flex gap-2 text-body text-muted">
                  <span aria-hidden className="text-accent">
                    &#8226;
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="text-small text-muted">
            <h3 className="font-display text-h3 font-normal text-ink">
              Good to know
            </h3>
            <p className="mt-2">
              A two-night minimum applies over weekends and public holidays.
              Company and contract stays can be invoiced monthly. Rates are
              quoted per suite, not per person — a second guest costs nothing
              extra.
            </p>
            <p className="mt-2">
              Availability moves quickly around school holidays and the
              conference season. Message us and we will hold a suite for
              twenty-four hours while you decide.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
