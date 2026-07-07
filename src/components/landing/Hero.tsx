import { ArrowRight, BadgeCheck, Mic2, Users, PlayCircle, MapPin, Calendar } from "lucide-react";

const stats = [
  { value: "12,400+", label: "Verified artists" },
  { value: "3,100+", label: "Agents onboarded" },
  { value: "48K+", label: "Bookings completed" },
  { value: "<2 hrs", label: "Avg. response time" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 sm:pt-20 lg:pt-24">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 grid-fade">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--color-ink) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gold/20 blur-[120px]" />
        <div className="absolute right-[-10%] top-[20%] h-[380px] w-[380px] rounded-full bg-bronze/25 blur-[110px]" />
        <div className="absolute left-[-10%] top-[35%] h-[320px] w-[320px] rounded-full bg-verified/10 blur-[110px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-16 px-6 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:px-8 lg:pb-32">
        {/* copy column */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-champagne">
            <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.5} />
            The verified booking platform for live talent
          </span>

          <h1
            className="animate-fade-up mt-6 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "0.05s" }}
          >
            Book verified talent.
            <br />
            <span className="text-gradient-brand">Skip the guesswork.</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-balance text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "0.1s" }}
          >
            VAB connects verified artists with serious agents through one platform —
            music profiles, live availability, Zoom consults, ironclad contracts, and secure
            payouts, from first message to final encore.
          </p>

          <div
            className="animate-fade-up mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            style={{ animationDelay: "0.15s" }}
          >
            <a
              href="#final-cta"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-6 py-3.5 text-sm font-semibold text-canvas shadow-lg shadow-gold/25 transition hover:opacity-90"
            >
              <Mic2 className="h-4 w-4" strokeWidth={2.5} />
              I&apos;m an Artist
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
            </a>
            <a
              href="#final-cta"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-surface-hover"
            >
              <Users className="h-4 w-4" strokeWidth={2.5} />
              I&apos;m an Agent
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
            </a>
          </div>

          <p
            className="animate-fade-up mt-5 text-xs text-faint sm:text-sm"
            style={{ animationDelay: "0.2s" }}
          >
            Free to browse &middot; Verified within 48 hours &middot; No long-term contracts
          </p>

          <dl
            className="animate-fade-up mt-12 grid w-full grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4 lg:grid-cols-2 lg:gap-x-8 xl:grid-cols-4"
            style={{ animationDelay: "0.25s" }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 lg:items-start">
                <dt className="font-[family-name:var(--font-display)] text-2xl font-bold text-ink sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="text-xs text-muted sm:text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* visual column */}
        <div className="relative mx-auto hidden h-[460px] w-full max-w-md lg:block">
          <div className="animate-float glass-panel absolute inset-x-0 top-0 rounded-3xl p-5 shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#D4AF37] via-[#F4D77A] to-[#8A6A2D] font-[family-name:var(--font-display)] font-bold text-canvas">
                  JB
                </div>
                <div>
                  <p className="flex items-center gap-1.5 font-[family-name:var(--font-display)] font-semibold text-ink">
                    Juno Blake
                    <BadgeCheck className="h-4 w-4 text-verified" strokeWidth={2.5} />
                  </p>
                  <p className="text-xs text-muted">R&amp;B / Soul &middot; Atlanta, GA</p>
                </div>
              </div>
              <span className="rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-semibold text-success">
                Available
              </span>
            </div>

            <div className="mt-5 flex items-end gap-1 rounded-xl bg-canvas-soft px-4 py-4">
              {[10, 18, 28, 14, 24, 32, 16, 22, 12, 20, 30, 15].map((h, i) => (
                <span
                  key={i}
                  className="animate-eq w-1.5 rounded-full bg-gradient-to-t from-[#8A6A2D] to-[#F4D77A]"
                  style={{ height: `${h}px`, animationDelay: `${i * 0.09}s` }}
                />
              ))}
              <PlayCircle className="ml-auto h-6 w-6 shrink-0 text-champagne" strokeWidth={1.75} />
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> Available nationwide
              </span>
              <span className="font-semibold text-ink">From $5,200</span>
            </div>
          </div>

          <div
            className="animate-float absolute -bottom-2 right-0 w-64 rounded-2xl glass-panel p-4 shadow-2xl shadow-black/40"
            style={{ animationDelay: "1.4s" }}
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-verified" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-verified" />
              </span>
              Booking confirmed
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted">
              <Calendar className="h-3.5 w-3.5" />
              Sat, Nov 14 &middot; The Moonlit Room
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-muted">Ryder engine</span>
              <span className="rounded-full bg-gold/15 px-2 py-0.5 font-semibold text-gold">Contract signed</span>
            </div>
          </div>

          <div
            className="animate-float absolute -top-6 -right-4 w-44 rounded-2xl glass-panel p-3.5 shadow-2xl shadow-black/40"
            style={{ animationDelay: "0.7s" }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-wide text-faint">Zoom consult</p>
            <p className="mt-1 text-sm font-semibold text-ink">Tomorrow, 2:30 PM</p>
            <div className="mt-2 flex -space-x-2">
              <div className="h-6 w-6 rounded-full border-2 border-canvas bg-gradient-to-br from-verified to-gold" />
              <div className="h-6 w-6 rounded-full border-2 border-canvas bg-gradient-to-br from-[#F4D77A] to-[#8A6A2D]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
