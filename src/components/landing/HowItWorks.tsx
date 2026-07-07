import { Search, Video, ShieldCheck, FileSignature, Trophy } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: Search,
    title: "Discover verified talent",
    description:
      "Agents browse Listings by genre, location, price, and rating. Artists build a profile with music, bio, and live availability.",
  },
  {
    icon: Video,
    title: "Connect & consult",
    description:
      "Message in the Inbox, then hop on a built-in Zoom call to lock the vibe, the set length, and the logistics.",
  },
  {
    icon: ShieldCheck,
    title: "Book with Ryder",
    description:
      "Send the request through VAB's verified booking engine — every hold is timestamped, confirmed, and tracked to close.",
  },
  {
    icon: FileSignature,
    title: "Sign, insure & pay",
    description:
      "Contracts and riders are e-signed in the Document Portal; deposits and payouts move through the secure Payment Portal.",
  },
  {
    icon: Trophy,
    title: "Perform & get ranked",
    description:
      "The show goes on. Reviews and completed bookings feed straight into the VAB Top Bookings charts.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-canvas-soft py-24 sm:py-28">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="How it works"
          title="From first message to final encore"
          description="Five verified steps replace the usual patchwork of DMs, spreadsheets, and PDF contracts."
        />

        <div className="mx-auto flex w-full max-w-3xl flex-col">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isLast = i === steps.length - 1;
            return (
              <div key={step.title} className="relative flex gap-6 pb-12 last:pb-0">
                {!isLast && (
                  <span className="absolute left-6 top-14 h-[calc(100%-2.5rem)] w-px bg-line-strong" />
                )}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-brand text-canvas shadow-lg shadow-gold/20">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <div className="flex flex-col gap-1.5 pt-1.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                    Step {i + 1}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-ink sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
