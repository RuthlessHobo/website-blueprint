import { Figure } from "@/components/Figure";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { Eyebrow, Section, SectionTitle } from "@/components/Section";
import type { MEDIA } from "@/lib/media";
import {
  CONTACT,
  SUITES,
  rand,
  whatsappHref,
} from "@/lib/content";

/**
 * The suites. Each card carries what a guest actually decides on — bed, size,
 * how many it sleeps, and the price — above the fold of the card, not buried
 * in prose.
 *
 * The arch on the image is the site's signature shape: a garden door, and the
 * one place the botanical half of the brand shows up in the geometry rather
 * than in a colour.
 */
export function Suites() {
  return (
    <Section id="suites" tone="sage">
      <Reveal>
        <Eyebrow>Three clusters</Eyebrow>
        <SectionTitle className="max-w-[18ch]">
          Pick the one that fits the stay.
        </SectionTitle>
      </Reveal>

      <div className="mt-6 grid gap-4 md:grid-cols-3 md:gap-3">
        {SUITES.map((suite, i) => (
          <Reveal key={suite.slug} delay={i * 0.08}>
            <article className="flex h-full flex-col">
              <Figure
                asset={suite.image as keyof typeof MEDIA}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="rounded-arch shadow-md"
                imgClassName="aspect-4/5"
              />

              <div className="mt-3 flex flex-1 flex-col">
                <h3 className="font-display text-h2 font-light">{suite.name}</h3>

                <p className="mt-1 text-label uppercase text-muted">
                  {suite.sleeps} · {suite.bed} · {suite.size}
                </p>

                <p className="mt-2 text-body text-muted">{suite.blurb}</p>

                <ul className="mt-3 space-y-1 border-t border-hairline pt-2">
                  {suite.features.map((f) => (
                    <li key={f} className="flex gap-1 text-small text-ink-soft">
                      <span aria-hidden className="text-accent">
                        &#8226;
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-body text-ink">
                  <span className="font-display text-h2 font-normal">
                    {rand(suite.rate)}
                  </span>{" "}
                  <span className="text-small text-muted">per night</span>
                </p>

                <ButtonLink
                  href={whatsappHref(
                    CONTACT.hosts[0].e164,
                    `Hi! I'd like to check availability for ${suite.name} at Bedfordview B&B.`,
                  )}
                  variant="ghost"
                  className="mt-2 self-start"
                >
                  Enquire
                </ButtonLink>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-6 text-small text-muted">
          Rates are per suite per night and include utilities, Wi-Fi, backup
          power and weekly servicing. Longer stays are discounted —{" "}
          <a
            href="#rates"
            className="text-accent-deep underline underline-offset-4 transition-opacity duration-(--duration-ui) ease-signature hover:opacity-60"
          >
            see the rate structure
          </a>
          .
        </p>
      </Reveal>
    </Section>
  );
}
