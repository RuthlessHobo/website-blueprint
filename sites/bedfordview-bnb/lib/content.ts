/**
 * Site content — one file, so the owners can change words and prices without
 * touching a component.
 *
 * ⚠️  PLACEHOLDER DATA IS MARKED `TODO(client)`. Everything so marked was
 * written to make the mockup readable and MUST be confirmed with James and
 * Barbara before launch. The contact details are the only figures taken from
 * a real source (the printed business card) and are correct.
 */

export const CONTACT = {
  name: "Bedfordview B&B",
  legalName: "Bedfordview B&B — Entire One-Bedroom Clusters",
  suburb: "Bedfordview",
  city: "Johannesburg",
  province: "Gauteng",
  country: "South Africa",
  email: "bedfordviewbandb@gmail.com",
  site: "www.bedfordviewbandb.com",
  hosts: [
    { name: "James", display: "072 808 3777", e164: "+27728083777" },
    { name: "Barbara", display: "083 600 4588", e164: "+27836004588" },
  ],
  social: {
    handle: "Bedfordview entire one bedroom clusters",
    instagram: "https://www.instagram.com/",  // TODO(client): real profile URL
    facebook: "https://www.facebook.com/",    // TODO(client): real page URL
  },
} as const;

/** wa.me wants the number with no plus and no spaces. */
export function whatsappHref(e164: string, message: string): string {
  return `https://wa.me/${e164.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export const ENQUIRY_MESSAGE =
  "Hi! I'd like to check availability at Bedfordview B&B.";

/* -------------------------------------------------------------------------- */

export const TRUST = [
  "15 min from OR Tambo",
  "Private entrance & parking",
  "Full kitchenette",
  "Backup power & fibre",
] as const;

/** TODO(client): confirm suite names, sizes, sleeping arrangements and rates. */
export const SUITES = [
  {
    slug: "garden",
    name: "The Garden Suite",
    size: "42 m²",
    sleeps: "Sleeps 2",
    bed: "King bed",
    rate: 1150,
    blurb:
      "The largest of the three, opening onto its own strip of lawn under the jacaranda. A king bed, a deep armchair by the window, and a patio that gets the morning sun.",
    features: ["Own patio & garden", "King bed", "Full kitchenette", "Walk-in shower"],
    image: "suiteGarden",
  },
  {
    slug: "courtyard",
    name: "The Courtyard Suite",
    size: "48 m²",
    sleeps: "Sleeps 3",
    bed: "Queen bed + sleeper couch",
    rate: 1250,
    blurb:
      "Built around a walled courtyard of potted olives and fig — private enough to eat breakfast in a dressing gown. The sleeper couch makes it the one for a small family.",
    features: ["Walled private courtyard", "Queen + sleeper couch", "Full kitchenette", "Separate lounge"],
    image: "suiteCourtyard",
  },
  {
    slug: "loft",
    name: "The Loft Suite",
    size: "36 m²",
    sleeps: "Sleeps 2",
    bed: "Double bed",
    rate: 980,
    blurb:
      "Up under the pitched roof, with a dormer window that looks straight into the treetops. The quietest room on the property and the easiest on a long stay.",
    features: ["Treetop dormer window", "Double bed", "Kitchenette", "Desk & fast Wi-Fi"],
    image: "suiteLoft",
  },
] as const;

export const AMENITIES = [
  {
    title: "Your own front door",
    copy: "Every cluster is self-contained with a private entrance and its own key. No shared hallway, no shared lounge, no host at the breakfast table unless you want one.",
  },
  {
    title: "A kitchen, not a kettle",
    copy: "Two-plate hob, microwave, bar fridge, proper crockery and a coffee maker. Long stays don't have to mean eating out every night.",
  },
  {
    title: "Uncapped fibre",
    copy: "Fast, uncapped fibre across the property, strong enough for video calls from the desk in every suite.",
  },
  {
    title: "Power through load-shedding",
    copy: "Inverter backup keeps the lights, the Wi-Fi and your chargers running through the schedule. You will mostly not notice.",
  },
  {
    title: "Secure off-street parking",
    copy: "Remote-controlled gates and a parking bay for each suite, inside the property line. Nothing parked on the verge.",
  },
  {
    title: "DStv & smart TV",
    copy: "A smart TV in every suite with DStv, and the sense to leave you alone with it.",
  },
  {
    title: "Serviced weekly",
    copy: "Fresh linen and a full service once a week, more often on request. Laundry facilities on site.",
  },
  {
    title: "Airport transfers",
    copy: "Arranged on request with a driver we actually know. Fifteen minutes each way, at any hour your flight lands.",
  },
] as const;

/** TODO(client): confirm drive times — these are typical off-peak estimates. */
export const DISTANCES = [
  { place: "OR Tambo International", detail: "18 km", minutes: "15 min" },
  { place: "Gillooly's Interchange (N3 / N12)", detail: "Highway access", minutes: "4 min" },
  { place: "Bedford Centre", detail: "Shops & restaurants", minutes: "4 min" },
  { place: "Eastgate Shopping Centre", detail: "Retail & cinemas", minutes: "5 min" },
  { place: "Johannesburg CBD", detail: "City centre", minutes: "20 min" },
  { place: "Sandton CBD", detail: "Business district", minutes: "25 min" },
] as const;

/** TODO(client): confirm discount structure before publishing. */
export const STAY_TIERS = [
  {
    label: "Nightly",
    qualifier: "1–6 nights",
    note: "Standard rate, minimum two nights over weekends.",
    discount: null,
  },
  {
    label: "Weekly",
    qualifier: "7+ nights",
    note: "For contract work, relocation and longer visits.",
    discount: "10% off",
  },
  {
    label: "Monthly",
    qualifier: "28+ nights",
    note: "Our most-booked rate. Invoiced monthly for company stays.",
    discount: "20% off",
  },
] as const;

export const INCLUDED = [
  "All utilities, water and inverter backup power",
  "Uncapped fibre Wi-Fi and DStv",
  "Weekly service and fresh linen",
  "Secure off-street parking for one vehicle",
  "Access to the garden, patio and braai",
] as const;

/**
 * TODO(client): REPLACE ENTIRELY. These are sample reviews written to show the
 * layout — they are not real guests and must not be published as if they were.
 * Swap in genuine Google or Booking.com reviews (with the reviewer's consent)
 * before this page goes live. The demo ribbon on the page says as much.
 */
export const REVIEWS = [
  {
    quote:
      "We booked two nights and stayed eleven. Having our own door and a kitchen made the whole trip feel less like being away.",
    attribution: "Sample review",
    context: "Placeholder — replace with a real guest review",
  },
  {
    quote:
      "I fly in late and leave early, and it is the only place near the airport that has never once felt like a compromise.",
    attribution: "Sample review",
    context: "Placeholder — replace with a real guest review",
  },
  {
    quote:
      "Quiet, spotless, and Barbara left milk in the fridge before we arrived. Small thing. It is why we keep coming back.",
    attribution: "Sample review",
    context: "Placeholder — replace with a real guest review",
  },
] as const;

/** TODO(client): confirm every policy below — especially pets and cancellation. */
export const FAQS = [
  {
    q: "What are check-in and check-out times?",
    a: "Check-in is from 14:00 and check-out by 10:00. We know flights don't respect either — tell us your arrival time and we will meet you, whatever the hour.",
  },
  {
    q: "Is it really self-contained?",
    a: "Yes. Each cluster is a complete one-bedroom unit with its own entrance, bathroom, kitchenette and living space. Nothing is shared with another guest.",
  },
  {
    q: "Is breakfast included?",
    a: "Every suite has a fitted kitchenette and we stock the basics before you arrive. A cooked breakfast can be arranged with a day's notice.",
  },
  {
    q: "What happens during load-shedding?",
    a: "Inverter backup covers the lights, Wi-Fi, plug points and the gate through the schedule. The hob and geyser run off the mains, so plan cooking around the slot.",
  },
  {
    q: "Is there parking, and is it secure?",
    a: "One off-street bay per suite behind remote-controlled gates, inside the property. The garden is walled and lit.",
  },
  {
    q: "Do you take longer stays?",
    a: "Often — contract workers, relocations and medical stays are a good part of what we do. Rates drop at seven nights and again at twenty-eight.",
  },
  {
    q: "Can you collect us from OR Tambo?",
    a: "Yes, on request. It is about fifteen minutes each way and we use a driver we know rather than whoever is nearest.",
  },
  {
    q: "Are children or pets welcome?",
    a: "Children are very welcome — the Courtyard Suite has a sleeper couch. Please ask us about pets before booking so we can put you in the right suite.",
  },
] as const;

/** "R1 150" — South African convention, thin-space thousands, no cents. */
export function rand(amount: number): string {
  return "R" + String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
