import { Reveal } from "@/components/Reveal";
import { Eyebrow, Section, SectionTitle } from "@/components/Section";
import { FAQS } from "@/lib/content";

/**
 * The FAQ is not a technical appendix — it is the last eight objections
 * standing between a guest and a message. Native <details> so it works
 * with no JavaScript, keyboard-operable for free, and open to a Ctrl-F.
 */
export function Faq() {
  return (
    <Section id="faq">
      <div className="grid gap-6 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-8">
        <Reveal>
          <Eyebrow>Before you book</Eyebrow>
          <SectionTitle>Questions we get asked.</SectionTitle>
          <p className="mt-3 text-body text-muted">
            Anything not answered here — just message James or Barbara. You will
            get a person, not a booking system.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group border-b border-hairline first:border-t"
              >
                <summary className="flex cursor-pointer list-none items-center gap-3 py-3 text-body text-ink transition-opacity duration-(--duration-ui) ease-signature hover:opacity-60 [&::-webkit-details-marker]:hidden">
                  <span className="flex-1">{faq.q}</span>
                  <span
                    aria-hidden
                    className="shrink-0 text-accent transition-transform duration-(--duration-ui) ease-signature group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="measure pb-3 text-body text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
