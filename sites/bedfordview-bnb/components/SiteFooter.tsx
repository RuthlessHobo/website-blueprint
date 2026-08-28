import { Wordmark } from "@/components/Wordmark";
import { CONTACT } from "@/lib/content";

const NAV = [
  { href: "#suites", label: "The suites" },
  { href: "#amenities", label: "What's included" },
  { href: "#location", label: "Location" },
  { href: "#rates", label: "Rates" },
  { href: "#faq", label: "Questions" },
] as const;

export function SiteFooter() {
  return (
    <footer className="on-dark bg-surface-dark px-3 pb-12 text-paper md:px-6">
      <div className="mx-auto w-full max-w-(--container-page) border-t border-hairline-dark pt-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <Wordmark tone="paper" />
            <p className="measure mt-2 text-small text-muted-dark">
              Self-contained one-bedroom garden suites in {CONTACT.suburb},{" "}
              {CONTACT.city}. Private entrance, full kitchenette, secure
              parking.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-label uppercase text-muted-dark">Explore</p>
            <ul className="mt-2 space-y-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-small text-paper transition-opacity duration-(--duration-ui) ease-signature hover:opacity-60"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-label uppercase text-muted-dark">Find us</p>
            <ul className="mt-2 space-y-1 text-small">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="break-all text-paper transition-opacity duration-(--duration-ui) ease-signature hover:opacity-60"
                >
                  {CONTACT.email}
                </a>
              </li>
              {CONTACT.hosts.map((host) => (
                <li key={host.e164}>
                  <a
                    href={`tel:${host.e164}`}
                    className="text-paper transition-opacity duration-(--duration-ui) ease-signature hover:opacity-60"
                  >
                    {host.display} — {host.name}
                  </a>
                </li>
              ))}
              <li className="pt-1 text-muted-dark">
                Instagram &amp; Facebook — {CONTACT.social.handle}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1 border-t border-hairline-dark pt-3">
          <p className="text-label uppercase text-muted-dark">
            &copy; {new Date().getFullYear()} {CONTACT.legalName}
          </p>
          <p className="text-label uppercase text-muted-dark">
            {CONTACT.suburb} · {CONTACT.province} · {CONTACT.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
