"use client";

import { motion, useReducedMotion } from "motion/react";
import { Figure } from "@/components/Figure";
import { ButtonLink } from "@/components/Button";
import { DUR_ENTRANCE, EASE_SIGNATURE } from "@/lib/motion";
import { heroVideoSrc } from "@/lib/media";
import { CONTACT, ENQUIRY_MESSAGE, TRUST, whatsappHref } from "@/lib/content";

/**
 * The hero.
 *
 * The poster image is the hero. The ambient loop is layered OVER it and fades
 * in only once it can actually play — so a slow connection, a blocked file, or
 * a guest who has asked for reduced motion all still get the full picture
 * rather than a black rectangle. On reduced motion the video is never even
 * requested, which saves the data as well as the vestibular system.
 */
export function Hero() {
  const reduced = useReducedMotion();
  const video = heroVideoSrc();

  const rise = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <section id="top" className="relative isolate min-h-svh overflow-hidden">
      {/* Layer 1 — the poster. Always present. */}
      <Figure
        asset="heroCourtyard"
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 h-full w-full"
      />

      {/* Layer 2 — the ambient loop, when there is one and motion is welcome. */}
      {video && !reduced && (
        <motion.video
          src={video}
          poster={undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: DUR_ENTRANCE, ease: EASE_SIGNATURE }}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
      )}

      {/* Layer 3 — the scrim. Without it the headline is unreadable, and a
          headline you can't read is not a headline. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-scrim-strong via-scrim-strong/55 to-scrim-soft"
      />

      {/* Layer 4 — grain, so the photograph reads as photographed. */}
      <div aria-hidden className="grain absolute inset-0 -z-10" />

      <div className="on-dark relative mx-auto flex min-h-svh w-full max-w-(--container-page) flex-col justify-end px-3 pt-16 pb-12 text-paper md:px-6">
        <motion.p
          {...rise}
          transition={{ duration: DUR_ENTRANCE, ease: EASE_SIGNATURE }}
          className="text-label uppercase text-accent-hover"
        >
          {CONTACT.suburb} · {CONTACT.city}
        </motion.p>

        <motion.h1
          {...rise}
          transition={{ duration: DUR_ENTRANCE, delay: 0.1, ease: EASE_SIGNATURE }}
          className="mt-2 max-w-[14ch] font-display text-display font-light"
        >
          Your own front door in Bedfordview.
        </motion.h1>

        <motion.p
          {...rise}
          transition={{ duration: DUR_ENTRANCE, delay: 0.2, ease: EASE_SIGNATURE }}
          className="measure mt-3 text-lead text-paper/85"
        >
          Self-contained one-bedroom garden suites in one of Johannesburg&rsquo;s
          quietest upmarket suburbs. Your own entrance, your own kitchen, your
          own parking — fifteen minutes from OR&nbsp;Tambo, five from dinner.
        </motion.p>

        <motion.div
          {...rise}
          transition={{ duration: DUR_ENTRANCE, delay: 0.3, ease: EASE_SIGNATURE }}
          className="mt-4 flex flex-wrap gap-2"
        >
          <ButtonLink
            href={whatsappHref(CONTACT.hosts[0].e164, ENQUIRY_MESSAGE)}
            variant="glow"
          >
            Check availability
          </ButtonLink>
          <ButtonLink href="#suites" variant="ghostDark" arrow={false}>
            See the suites
          </ButtonLink>
        </motion.div>

        {/* The four things a guest is actually deciding on. */}
        <motion.ul
          {...rise}
          transition={{ duration: DUR_ENTRANCE, delay: 0.4, ease: EASE_SIGNATURE }}
          className="mt-6 flex flex-wrap gap-x-4 gap-y-1 border-t border-hairline-dark pt-3"
        >
          {TRUST.map((item) => (
            <li key={item} className="text-label uppercase text-paper/70">
              {item}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
