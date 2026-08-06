import type { ReactNode } from "react";

/**
 * Resting card: shadow-sm. Hover lift: shadow-md (blueprint §6).
 * Depth is a vocabulary of four — never invent a fifth shadow here.
 */
export function Card({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-md border border-hairline bg-paper p-4 shadow-sm transition-shadow duration-(--duration-ui) ease-signature hover:shadow-md">
      <h3 className="font-display text-h2">{title}</h3>
      <p className="mt-2 text-body text-muted">{children}</p>
    </div>
  );
}
