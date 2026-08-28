import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { CONTACT } from "@/lib/content";
import "./globals.css";

/* Two families, two jobs (blueprint §4).
   Cormorant Garamond carries the engraved-serif voice of the printed card —
   its italic stands in for the script wordmark, because a third family would
   break the rule that holds the rest of the system together.
   Inter carries every word a guest actually has to read.
   Both are self-hosted by next/font with a real fallback stack and
   display:swap, so text is never invisible while they load
   (knowledge/performance/font-loading.md). */
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display-src",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body-src",
  display: "swap",
});

const DESCRIPTION =
  "Four self-contained one-bedroom garden suites in Bedfordview, Johannesburg — private entrance, full kitchenette, secure parking, fifteen minutes from OR Tambo.";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${CONTACT.site.replace(/^www\./, "")}`),
  title: {
    default: `${CONTACT.name} — Private one-bedroom garden suites`,
    // Every page gets its own title, never a templated duplicate
    // (knowledge/seo/unique-metadata.md).
    template: `%s — ${CONTACT.name}`,
  },
  description: DESCRIPTION,
  keywords: [
    "Bedfordview accommodation",
    "Bedfordview B&B",
    "self-catering Johannesburg",
    "OR Tambo accommodation",
    "long stay Johannesburg east",
  ],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    title: `${CONTACT.name} — Private one-bedroom garden suites`,
    description: DESCRIPTION,
    siteName: CONTACT.name,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-ZA" className={`${display.variable} ${body.variable}`}>
      <head>
        {/* Motion renders reveals at opacity 0 and animates them in on scroll.
            With JavaScript off that never happens and the page reads as blank,
            so undo the hidden state outright for those visitors. The content is
            in the HTML either way — this is about people, not crawlers. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
