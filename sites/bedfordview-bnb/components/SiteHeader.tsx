"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "@/components/Wordmark";
import { ButtonLink } from "@/components/Button";
import { CONTACT, ENQUIRY_MESSAGE, whatsappHref } from "@/lib/content";

const NAV = [
  { href: "#suites", label: "The suites" },
  { href: "#amenities", label: "What's included" },
  { href: "#location", label: "Location" },
  { href: "#rates", label: "Rates" },
  { href: "#enquire", label: "Contact" },
] as const;

/**
 * Sits transparent over the hero and settles onto the canvas once you scroll
 * past it — so the hero image is never boxed in by a bar, and the nav is never
 * unreadable over photography.
 */
export function SiteHeader() {
  const [settled, setSettled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSettled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onDark = !settled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-(--duration-ui) ease-signature ${
        settled
          ? "border-b border-hairline bg-paper/90 backdrop-blur"
          : "on-dark border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-(--container-page) items-center gap-3 px-3 py-2 md:px-6">
        <a href="#top" className="shrink-0">
          <span className="sr-only">{CONTACT.name} — back to top</span>
          <Wordmark tone={onDark ? "paper" : "ink"} />
        </a>

        <nav className="ml-auto hidden items-center gap-4 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-small transition-opacity duration-(--duration-ui) ease-signature hover:opacity-60 ${
                onDark ? "text-paper" : "text-ink-soft"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <ButtonLink
          href={whatsappHref(CONTACT.hosts[0].e164, ENQUIRY_MESSAGE)}
          variant={onDark ? "ghostDark" : "primary"}
          className="ml-auto lg:ml-0"
        >
          Check availability
        </ButtonLink>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
          className={`shrink-0 text-label uppercase lg:hidden ${
            onDark ? "text-paper" : "text-ink"
          }`}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-hairline bg-paper px-3 py-2 lg:hidden"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-1 text-body text-ink-soft transition-opacity duration-(--duration-ui) ease-signature hover:opacity-60"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
