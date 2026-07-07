"use client";

import { useMemo, useState } from "react";
import { CalendarClock, DollarSign, MapPin, Star, Ticket } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Avatar } from "@/components/ui/Avatar";
import { artists } from "@/lib/mockData";

type SortKey = "bookings" | "reviews" | "cost" | "location" | "genre";

const tabs: { key: SortKey; label: string; icon: typeof Ticket }[] = [
  { key: "bookings", label: "# of Bookings", icon: Ticket },
  { key: "reviews", label: "Reviews", icon: Star },
  { key: "cost", label: "Cost", icon: DollarSign },
  { key: "location", label: "Location", icon: MapPin },
  { key: "genre", label: "Genre", icon: CalendarClock },
];

export function TopBookings() {
  const [sortKey, setSortKey] = useState<SortKey>("bookings");

  const ranked = useMemo(() => {
    const list = [...artists];
    switch (sortKey) {
      case "bookings":
        return list.sort((a, b) => b.bookings - a.bookings);
      case "reviews":
        return list.sort((a, b) => b.reviews - a.reviews);
      case "cost":
        return list.sort((a, b) => b.priceFrom - a.priceFrom);
      case "location":
        return list.sort((a, b) => a.city.localeCompare(b.city));
      case "genre":
        return list.sort((a, b) => a.genres[0].localeCompare(b.genres[0]));
      default:
        return list;
    }
  }, [sortKey]).slice(0, 8);

  function metric(artist: (typeof artists)[number]) {
    switch (sortKey) {
      case "bookings":
        return `${artist.bookings} bookings`;
      case "reviews":
        return `${artist.reviews} reviews · ${artist.rating}★`;
      case "cost":
        return `From $${artist.priceFrom.toLocaleString()}`;
      case "location":
        return `${artist.city}, ${artist.region}`;
      case "genre":
        return artist.genres.join(" / ");
    }
  }

  return (
    <section id="top-bookings" className="bg-canvas-soft py-24 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="VAB Top Bookings"
          title="The most-booked verified artists"
          description="Ranked live from real booking activity — sort by what matters most to your event."
        />

        <div className="mx-auto flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = sortKey === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setSortKey(tab.key)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "border-transparent bg-gradient-brand text-canvas"
                    : "border-line-strong bg-surface text-muted hover:bg-surface-hover hover:text-ink"
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mx-auto flex w-full max-w-3xl flex-col gap-2">
          {ranked.map((artist, i) => (
            <div
              key={artist.id}
              className="flex items-center gap-2 rounded-2xl border border-line bg-surface p-3 transition hover:border-line-strong hover:bg-surface-hover sm:gap-4 sm:p-5"
            >
              <span
                className={`w-6 shrink-0 text-center font-[family-name:var(--font-display)] text-base font-bold sm:w-8 sm:text-xl ${
                  i < 3 ? "text-gradient-brand" : "text-faint"
                }`}
              >
                {i + 1}
              </span>
              <Avatar initials={artist.initials} gradient={artist.gradient} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-[family-name:var(--font-display)] font-semibold text-ink">
                  {artist.name}
                </p>
                <p className="truncate text-xs text-muted">{artist.genres.join(", ")}</p>
              </div>
              <span className="w-16 shrink-0 text-right text-xs font-semibold text-ink sm:w-auto sm:text-sm">
                {metric(artist)}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
