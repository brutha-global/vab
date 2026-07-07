import {
  CalendarCheck2,
  Video,
  Music4,
  MapPin,
  Inbox,
  Wallet,
  ListChecks,
  FileText,
  Bell,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

function CardShell({
  className = "",
  eyebrow,
  icon,
  title,
  description,
  children,
}: {
  className?: string;
  eyebrow: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`group relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-line bg-surface p-7 transition hover:border-line-strong hover:bg-surface-hover ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-brand-soft text-gold">
          {icon}
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">{eyebrow}</span>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-ink">{title}</h3>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
      </div>
      {children && <div className="mt-auto pt-2">{children}</div>}
    </div>
  );
}

export function FeatureGrid() {
  return (
    <section id="features" className="py-24 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Everything in one platform"
          title="One login. The entire booking, handled."
          description="From the first Zoom call to the final payout, VAB replaces the spreadsheets, email threads, and PDF contracts with a single verified workflow."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Ryder Booking Engine — large */}
          <CardShell
            className="lg:col-span-7"
            eyebrow="Verified Booking System"
            icon={<ShieldCheck className="h-5 w-5" strokeWidth={2} />}
            title="Ryder™ Booking Engine"
            description="VAB's verified booking engine, Ryder, moves every request through a locked workflow — no ghosted deposits, no verbal-only holds."
          >
            <div className="flex flex-wrap items-center gap-2">
              {["Request", "Verify", "Confirm", "Contract", "Payout"].map((step, i, arr) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-full border border-line-strong bg-canvas px-3 py-1.5 text-xs font-semibold text-ink">
                    {step}
                  </span>
                  {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-faint" />}
                </div>
              ))}
            </div>
          </CardShell>

          {/* Payment Portal */}
          <CardShell
            className="lg:col-span-5"
            eyebrow="Payment Portal"
            icon={<Wallet className="h-5 w-5" strokeWidth={2} />}
            title="Secure payments, escrow-backed"
            description="Deposits, balances, and payouts flow through VAB's escrow-backed portal so artists get paid and agents stay protected."
          >
            <div className="flex items-center justify-between rounded-2xl bg-canvas px-4 py-3 text-sm">
              <span className="text-muted">Final payout &middot; The Moonlit Room</span>
              <span className="font-[family-name:var(--font-display)] font-bold text-success">+$5,200</span>
            </div>
          </CardShell>

          {/* Document Portal */}
          <CardShell
            className="lg:col-span-5"
            eyebrow="Document Portal"
            icon={<FileText className="h-5 w-5" strokeWidth={2} />}
            title="Contracts &amp; riders, e-signed"
            description="Tech riders, hospitality riders, insurance certs, and contracts live in one thread — signed, timestamped, and searchable."
          >
            <div className="flex flex-col gap-2">
              {["Performance Contract.pdf", "Stage Rider — v3.pdf", "Certificate of Insurance.pdf"].map((doc) => (
                <div key={doc} className="flex items-center justify-between rounded-xl bg-canvas px-3.5 py-2.5 text-xs">
                  <span className="text-ink">{doc}</span>
                  <span className="rounded-full bg-verified/15 px-2 py-0.5 font-semibold text-verified">Signed</span>
                </div>
              ))}
            </div>
          </CardShell>

          {/* Zoom Calls */}
          <CardShell
            className="lg:col-span-3"
            eyebrow="Zoom Calls"
            icon={<Video className="h-5 w-5" strokeWidth={2} />}
            title="Built-in Zoom consults"
            description="Vet the fit before you book — schedule a video consult straight from the artist's profile."
          >
            <div className="flex items-center gap-2 rounded-2xl bg-canvas px-3.5 py-2.5 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-danger" />
              Live in 00:24
            </div>
          </CardShell>

          {/* Music Profiles */}
          <CardShell
            className="lg:col-span-4"
            eyebrow="Music Profiles"
            icon={<Music4 className="h-5 w-5" strokeWidth={2} />}
            title="Profiles built around the music"
            description="Embedded tracks, live set reels, and press photos — so agents hear the act before they book it."
          >
            <div className="flex items-end gap-1 rounded-2xl bg-canvas px-4 py-3">
              {[8, 14, 22, 12, 18, 26, 10, 16, 24, 11].map((h, i) => (
                <span
                  key={i}
                  className="animate-eq w-1.5 rounded-full bg-gradient-to-t from-[#8A6A2D] to-[#F4D77A]"
                  style={{ height: `${h}px`, animationDelay: `${i * 0.08}s` }}
                />
              ))}
            </div>
          </CardShell>

          {/* Bio & Location */}
          <CardShell
            className="lg:col-span-3"
            eyebrow="Bio &amp; Location"
            icon={<MapPin className="h-5 w-5" strokeWidth={2} />}
            title="Bio, home base &amp; reach"
            description="Searchable location and travel radius so agents only see artists who can actually make the date."
          >
            <div className="flex flex-wrap gap-2">
              {["Atlanta, GA", "Southeast", "Fly anywhere"].map((tag) => (
                <span key={tag} className="rounded-full border border-line-strong bg-canvas px-2.5 py-1 text-[11px] text-muted">
                  {tag}
                </span>
              ))}
            </div>
          </CardShell>

          {/* Inbox */}
          <CardShell
            className="lg:col-span-3"
            eyebrow="Inbox System"
            icon={<Inbox className="h-5 w-5" strokeWidth={2} />}
            title="One inbox, every booking"
            description="Every negotiation, rider note, and date change lives in a single verified thread per booking."
          >
            <div className="flex -space-x-2">
              <div className="h-7 w-7 rounded-full border-2 border-surface bg-gradient-to-br from-verified to-gold" />
              <div className="h-7 w-7 rounded-full border-2 border-surface bg-gradient-to-br from-[#F4D77A] to-[#8A6A2D]" />
              <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface bg-canvas text-[10px] font-semibold text-muted">
                +2
              </div>
            </div>
          </CardShell>

          {/* To-Do / Schedule */}
          <CardShell
            className="lg:col-span-3"
            eyebrow="To-Do &amp; Schedule"
            icon={<ListChecks className="h-5 w-5" strokeWidth={2} />}
            title="Every show, one schedule"
            description="Deposits due, load-in times, and contract sign-offs tracked as tasks against your live calendar."
          >
            <div className="flex items-center gap-2 text-xs text-muted">
              <CalendarCheck2 className="h-4 w-4 text-verified" />
              3 tasks due this week
            </div>
          </CardShell>

          {/* Notifications */}
          <CardShell
            className="lg:col-span-3"
            eyebrow="Notifications"
            icon={<Bell className="h-5 w-5" strokeWidth={2} />}
            title="Real-time alerts"
            description="Booking requests, signed contracts, and cleared payouts — pushed the moment they happen."
          >
            <div className="flex items-center justify-between rounded-2xl bg-canvas px-3.5 py-2.5 text-xs">
              <span className="text-ink">Contract signed by Juno Blake</span>
              <span className="text-faint">2m</span>
            </div>
          </CardShell>
        </div>
      </Container>
    </section>
  );
}
