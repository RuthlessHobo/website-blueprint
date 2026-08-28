import { Reveal } from "@/components/Reveal";
import { Eyebrow, Section, SectionTitle } from "@/components/Section";
import { DISTANCES } from "@/lib/content";

/**
 * Location — the section that actually sells an east-Johannesburg B&B.
 *
 * The one dark surface on the page. Depth here comes from the contrast between
 * the warm canvas above and this, not from the accent (blueprint §3).
 */
export function Location() {
  return (
    <Section id="location" tone="dark">
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <Reveal>
          <Eyebrow tone="dark">Bedfordview, Gauteng</Eyebrow>
          <SectionTitle className="max-w-[16ch]">
            Fifteen minutes from the plane.
            <span className="italic text-muted-dark"> Five from dinner.</span>
          </SectionTitle>
          <div className="measure mt-3 space-y-2 text-body text-muted-dark">
            <p>
              Bedfordview sits on the ridge between Johannesburg and Ekurhuleni —
              old trees, walled gardens, and the rare combination of being quiet
              at night and four minutes from a highway on-ramp.
            </p>
            <p>
              It is the reason guests keep choosing this side of the city: you
              are close enough to OR&nbsp;Tambo to leave for a dawn flight
              without setting an alarm for 3am, and close enough to Eastgate and
              Bedford Centre that dinner is a five-minute drive rather than an
              expedition.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul>
            {DISTANCES.map((d) => (
              <li
                key={d.place}
                className="flex items-baseline gap-3 border-b border-hairline-dark py-2 first:border-t"
              >
                <div className="flex-1">
                  <p className="text-body text-paper">{d.place}</p>
                  <p className="text-small text-muted-dark">{d.detail}</p>
                </div>
                <p className="shrink-0 font-display text-h3 font-normal text-accent-hover">
                  {d.minutes}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-small text-muted-dark">
            Drive times are typical off-peak estimates. Airport transfers can be
            arranged on request.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
