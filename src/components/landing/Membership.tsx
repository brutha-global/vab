import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { membershipTiers } from "@/lib/mockData";

export function Membership() {
  return (
    <section id="membership" className="bg-canvas-soft py-24 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Membership"
          title="Three tiers. Grow at your own pace."
          description="Start free as a Verified artist or agent, then upgrade as your booking volume grows."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {membershipTiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col gap-6 rounded-3xl border p-8 ${
                tier.featured
                  ? "border-transparent bg-gradient-brand text-canvas shadow-2xl shadow-gold/25 lg:-translate-y-3"
                  : "border-line bg-surface"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-canvas px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink shadow">
                  Most popular
                </span>
              )}

              <div className="flex flex-col gap-1.5">
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">
                  {tier.name}
                </h3>
                <p className={`text-sm ${tier.featured ? "text-canvas/80" : "text-muted"}`}>{tier.tagline}</p>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="font-[family-name:var(--font-display)] text-4xl font-bold">{tier.price}</span>
                <span className={`text-sm ${tier.featured ? "text-canvas/80" : "text-muted"}`}>
                  {tier.cadence}
                </span>
              </div>

              <ul className="flex flex-col gap-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${tier.featured ? "text-canvas" : "text-verified"}`}
                      strokeWidth={2.5}
                    />
                    <span className={tier.featured ? "text-canvas/90" : "text-muted"}>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#final-cta"
                className={`mt-auto inline-flex items-center justify-center rounded-full py-3 text-sm font-semibold transition ${
                  tier.featured
                    ? "bg-canvas text-ink hover:bg-canvas-soft"
                    : "border border-line-strong text-ink hover:bg-surface-hover"
                }`}
              >
                {tier.price === "$0" ? "Create free profile" : `Start ${tier.name}`}
              </a>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
