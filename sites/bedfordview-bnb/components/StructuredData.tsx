import { CONTACT, SUITES, rand } from "@/lib/content";

/**
 * JSON-LD for a lodging business. This is the difference between Google
 * showing a blue link and Google showing the phone number, the suburb and the
 * price band — which for a local B&B is most of the SEO that matters.
 *
 * Note what is deliberately ABSENT: no aggregateRating and no Review nodes.
 * The reviews on this page are placeholders, and marking up invented reviews
 * as structured data is exactly the kind of thing that earns a manual penalty.
 * Add them here only once they are real.
 *
 * TODO(client): add the street address and geo coordinates — a LocalBusiness
 * without them ranks materially worse in "near me" searches.
 */
export function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BedAndBreakfast",
    name: CONTACT.legalName,
    description:
      "Self-contained one-bedroom garden suites in Bedfordview, Johannesburg, with private entrances, full kitchenettes and secure parking, fifteen minutes from OR Tambo International Airport.",
    url: `https://${CONTACT.site.replace(/^www\./, "")}`,
    email: CONTACT.email,
    telephone: CONTACT.hosts.map((h) => h.e164),
    address: {
      "@type": "PostalAddress",
      addressLocality: CONTACT.suburb,
      addressRegion: CONTACT.province,
      addressCountry: "ZA",
    },
    priceRange: `${rand(Math.min(...SUITES.map((s) => s.rate)))}–${rand(
      Math.max(...SUITES.map((s) => s.rate)),
    )} per night`,
    numberOfRooms: SUITES.length,
    petsAllowed: "On request",
    amenityFeature: [
      "Private entrance",
      "Kitchenette",
      "Free uncapped Wi-Fi",
      "Backup power",
      "Secure off-street parking",
      "DStv",
      "Airport transfers on request",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
  };

  return (
    <script
      type="application/ld+json"
      // The payload is built from local constants, never from user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
