import { Check, Mic2, Users, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const artistPoints = [
  "Showcase music, video reels, bio & location on one verified profile",
  "Publish live availability so agents only reach out for real dates",
  "Take Zoom consults and negotiate directly in your Inbox",
  "Sign contracts and riders in the Document Portal — no email PDFs",
  "Get paid through the secure Payment Portal, deposit to final payout",
  "Climb the VAB Top Bookings charts as reviews and bookings grow",
];

const agentPoints = [
  "Search Verified Listings by genre, location, price & availability",
  "Vet talent instantly with verified badges and review history",
  "Book Zoom calls before you commit to a date",
  "Manage riders, insurance & contracts in one Document Portal thread",
  "Pay securely with escrow-backed protection on every booking",
  "Track every hold, deposit & show night from one To-Do Schedule",
];

export function DualProfiles() {
  return (
    <section className="py-24 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Two sides, one platform"
          title="Built for artists. Built for agents."
          description="VAB isn't a listings board bolted onto a contact form — it's a dedicated workspace for both sides of the booking, with the tools each side actually needs."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6 rounded-3xl border border-line bg-surface p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-bronze">
                <Mic2 className="h-6 w-6 text-canvas" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
                  For Artists
                </h3>
                <p className="text-sm text-muted">Get discovered. Get booked. Get paid.</p>
              </div>
            </div>
            <ul className="flex flex-col gap-3">
              {artistPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-verified" strokeWidth={2.5} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <a
              href="#final-cta"
              className="group mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
            >
              Create your artist profile
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
            </a>
          </div>

          <div className="flex flex-col gap-6 rounded-3xl border border-line bg-surface p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-verified to-gold">
                <Users className="h-6 w-6 text-canvas" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">
                  For Agents
                </h3>
                <p className="text-sm text-muted">Source, vet, and book with confidence.</p>
              </div>
            </div>
            <ul className="flex flex-col gap-3">
              {agentPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-verified" strokeWidth={2.5} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <a
              href="#final-cta"
              className="group mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
            >
              Create your agent profile
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
