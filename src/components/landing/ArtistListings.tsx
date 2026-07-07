"use client";

import { useMemo, useState } from "react";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { artists } from "@/lib/mockData";

const genres = ["All", ...Array.from(new Set(artists.flatMap((a) => a.genres))).sort()];

export function ArtistListings() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () => (active === "All" ? artists : artists.filter((a) => a.genres.includes(active))),
    [active]
  );

  return (
    <section id="listings" className="py-24 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Listings"
          title="Verified artists, ready to book"
          description="Every profile below is identity-verified with a real booking and review history — filter by genre to see who's available."
        />

        <div className="flex flex-wrap justify-center gap-2">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setActive(genre)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                active === genre
                  ? "border-transparent bg-gradient-brand text-canvas"
                  : "border-line-strong bg-surface text-muted hover:bg-surface-hover hover:text-ink"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((artist) => (
            <div
              key={artist.id}
              className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6 transition hover:border-line-strong hover:bg-surface-hover"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar initials={artist.initials} gradient={artist.gradient} />
                  <div>
                    <p className="font-[family-name:var(--font-display)] font-semibold text-ink">
                      {artist.name}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-muted">
                      <MapPin className="h-3 w-3" />
                      {artist.city}, {artist.region}
                    </p>
                  </div>
                </div>
                <VerifiedBadge label={artist.tier} />
              </div>

              <p className="text-sm leading-relaxed text-muted">{artist.blurb}</p>

              <div className="flex flex-wrap gap-1.5">
                {artist.genres.map((g) => (
                  <span
                    key={g}
                    className="rounded-full border border-line-strong bg-canvas px-2.5 py-1 text-[11px] text-muted"
                  >
                    {g}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-line pt-4 text-sm">
                <span className="flex items-center gap-1.5 font-semibold text-ink">
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  {artist.rating}
                  <span className="font-normal text-faint">({artist.reviews})</span>
                </span>
                <span className="text-muted">
                  From <span className="font-semibold text-ink">${artist.priceFrom.toLocaleString()}</span>
                </span>
              </div>

              <a
                href="#final-cta"
                className="group inline-flex items-center justify-center gap-1.5 rounded-full border border-line-strong py-2.5 text-sm font-semibold text-ink transition hover:bg-surface-hover"
              >
                View profile
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
              </a>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
