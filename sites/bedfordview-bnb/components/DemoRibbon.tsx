"use client";

import { useState } from "react";

/**
 * This is a mockup, and it says so.
 *
 * The photography is AI-generated and the reviews, rates and policies are
 * placeholders. A demo that quietly looks like a live business is how a client
 * ends up showing fabricated guest reviews to real guests. Delete this
 * component — and the placeholders it warns about — when the real content
 * lands.
 */
export function DemoRibbon() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-hairline-dark bg-ink px-3 py-1 text-paper">
      <div className="mx-auto flex w-full max-w-(--container-page) items-center gap-2">
        <p className="text-small">
          <span className="font-medium">Demo preview.</span>{" "}
          <span className="text-muted-dark">
            Photography is AI-generated placeholder imagery; rates, reviews and
            policies are sample content pending the owners&rsquo; confirmation.
            Contact details are real.
          </span>
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="ml-auto shrink-0 text-label uppercase text-muted-dark transition-colors duration-(--duration-ui) ease-signature hover:text-paper"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
