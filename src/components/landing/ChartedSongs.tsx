import { Minus, TrendingDown, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { chartedSongs } from "@/lib/mockData";

function Trend({ rank, prevRank }: { rank: number; prevRank: number | null }) {
  if (prevRank === null) {
    return <span className="rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold">NEW</span>;
  }
  const diff = prevRank - rank;
  if (diff > 0) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-success">
        <TrendingUp className="h-3.5 w-3.5" strokeWidth={2.5} />
        {diff}
      </span>
    );
  }
  if (diff < 0) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-danger">
        <TrendingDown className="h-3.5 w-3.5" strokeWidth={2.5} />
        {Math.abs(diff)}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-faint">
      <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
    </span>
  );
}

export function ChartedSongs() {
  return (
    <section id="charted-songs" className="py-24 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Charted Songs"
          title="The VAB Top 10"
          description="Booking demand and listener momentum, ranked weekly across every genre on the platform."
        />

        <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-faint">
            <span>Track</span>
            <span className="hidden sm:inline">Weeks charted</span>
          </div>
          {chartedSongs.map((song) => (
            <div
              key={song.rank}
              className="flex items-center gap-2 border-b border-line px-4 py-3.5 last:border-b-0 hover:bg-surface-hover sm:gap-4 sm:px-6 sm:py-4"
            >
              <span
                className={`w-5 shrink-0 text-center font-[family-name:var(--font-display)] text-base font-bold sm:w-7 sm:text-lg ${
                  song.rank <= 3 ? "text-gradient-brand" : "text-faint"
                }`}
              >
                {song.rank}
              </span>

              {song.rank === 1 ? (
                <div className="hidden h-9 w-9 shrink-0 items-end justify-center gap-0.5 rounded-lg bg-canvas px-1.5 py-1.5 sm:flex">
                  {[6, 12, 8, 14].map((h, i) => (
                    <span
                      key={i}
                      className="animate-eq w-1 rounded-full bg-gradient-to-t from-[#8A6A2D] to-[#F4D77A]"
                      style={{ height: `${h}px`, animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
              ) : (
                <div className="hidden h-9 w-9 shrink-0 rounded-lg bg-gradient-to-br from-gold/25 to-bronze/25 sm:block" />
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate font-[family-name:var(--font-display)] font-semibold text-ink">
                  {song.title}
                </p>
                <p className="truncate text-xs text-muted">{song.artist}</p>
              </div>

              <span className="hidden shrink-0 text-sm text-muted sm:inline">{song.weeks} wks</span>
              <div className="w-9 shrink-0 text-right sm:w-10">
                <Trend rank={song.rank} prevRank={song.prevRank} />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
