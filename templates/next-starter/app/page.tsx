import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";

/**
 * Reference page — proof the token system holds together, and a shape to
 * replace. Build the real site ONE SECTION AT A TIME (blueprint code-gen step
 * 2): hero, then features, then pricing, then testimonials, then footer.
 * Review each against the Figma frame before starting the next.
 */
export default function Home() {
  return (
    <main>
      <Section className="min-h-svh flex flex-col justify-center">
        <Reveal>
          <p className="text-label uppercase tracking-[0.09em] text-muted">
            Token system — live
          </p>
          <h1 className="mt-3 font-display text-display max-w-[16ch]">
            Constraints, not additions.
          </h1>
          <p className="mt-3 max-w-[52ch] text-lead text-muted">
            One canvas, one ink, one accent, two fonts, one spacing scale, one
            radius family, four shadows, one easing curve. Replace these values
            with the real design — keep the discipline.
          </p>
          <div className="mt-4 flex gap-2">
            <Button>Primary action</Button>
            <Button variant="ghost" arrow={false}>
              Secondary
            </Button>
          </div>
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <h2 className="font-display text-h1">The vocabulary</h2>
        </Reveal>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["Color", "One canvas, one ink, one rationed accent."],
            ["Rhythm", "Every gap is 8, 16, 24, 32, 48 or 64. Nothing between."],
            ["Depth", "sm rests, md lifts, lg elevates, glow is one moment."],
          ].map(([title, copy], i) => (
            <Reveal key={title} delay={i * 0.08}>
              <Card title={title}>{copy}</Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section dark>
        <Reveal>
          <h2 className="font-display text-h1 max-w-[18ch]">
            The accent lands because it is rationed.
          </h2>
          <p className="mt-3 max-w-[52ch] text-lead opacity-70">
            A second accent would have halved its power.
          </p>
        </Reveal>
      </Section>

      <footer className="border-t border-hairline px-3 py-4">
        <div className="mx-auto w-full max-w-(--container-page) text-label uppercase tracking-[0.09em] text-muted">
          Replace this footer.
        </div>
      </footer>
    </main>
  );
}
