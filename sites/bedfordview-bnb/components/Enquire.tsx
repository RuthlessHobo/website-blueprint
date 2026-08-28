import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { Section } from "@/components/Section";
import { CONTACT, ENQUIRY_MESSAGE, whatsappHref } from "@/lib/content";

/**
 * The close.
 *
 * No contact form. A small B&B answers WhatsApp in minutes and an inbox in
 * days, and a form that lands in a spam folder is worse than no form at all —
 * so the primary action is the channel the owners actually watch. (A real
 * availability calendar and booking engine is the obvious phase-two upgrade;
 * see README.)
 *
 * This section spends the site's ONE accent glow. Its power is its rarity.
 */
export function Enquire() {
  return (
    <Section id="enquire" tone="dark" className="relative isolate overflow-hidden">
      <div aria-hidden className="grain absolute inset-0 -z-10" />

      <Reveal>
        <p className="text-label uppercase text-accent-hover">
          Check availability
        </p>
        <h2 className="mt-2 max-w-[16ch] font-display text-display font-light">
          Come and see the garden.
        </h2>
        <p className="measure mt-3 text-lead text-muted-dark">
          Tell us your dates and how long you are staying. If we are full we
          will say so straight away and point you at someone good — we would
          rather that than waste your afternoon.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-4 flex flex-wrap gap-2">
          <ButtonLink
            href={whatsappHref(CONTACT.hosts[0].e164, ENQUIRY_MESSAGE)}
            variant="glow"
          >
            WhatsApp {CONTACT.hosts[0].name}
          </ButtonLink>
          <ButtonLink
            href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Availability enquiry — Bedfordview B&B")}`}
            variant="ghostDark"
            arrow={false}
          >
            Email us
          </ButtonLink>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="mt-8 grid gap-3 border-t border-hairline-dark pt-4 sm:grid-cols-3">
          {CONTACT.hosts.map((host) => (
            <div key={host.e164}>
              <p className="text-label uppercase text-muted-dark">
                {host.name}
              </p>
              <a
                href={`tel:${host.e164}`}
                className="mt-1 block font-display text-h3 font-normal text-paper transition-opacity duration-(--duration-ui) ease-signature hover:opacity-60"
              >
                {host.display}
              </a>
              <a
                href={whatsappHref(host.e164, ENQUIRY_MESSAGE)}
                className="text-small text-accent-hover transition-opacity duration-(--duration-ui) ease-signature hover:opacity-60"
              >
                WhatsApp
              </a>
            </div>
          ))}

          <div>
            <p className="text-label uppercase text-muted-dark">Email</p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="mt-1 block break-all text-body text-paper transition-opacity duration-(--duration-ui) ease-signature hover:opacity-60"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
