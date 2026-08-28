/**
 * The wordmark, rebuilt from the printed card rather than pasted from it:
 * the engraved display "B" leading straight into the name in the display
 * serif's italic — which is how the card's script is honoured without
 * inviting a third font.
 *
 * The B and the rest of the name are separate spans for the weight change
 * only. There is deliberately no gap between them — it is one word.
 */
export function Wordmark({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  const ink = tone === "ink";
  const color = ink ? "text-ink" : "text-paper";

  return (
    <span className="inline-flex items-baseline gap-1">
      <span className={`font-display text-h3 leading-none ${color}`}>
        <span className="font-medium">B</span>
        <span className="font-light italic">edfordview</span>
      </span>
      <span
        className={`text-label uppercase ${ink ? "text-muted" : "text-muted-dark"}`}
      >
        B&amp;B
      </span>
    </span>
  );
}
