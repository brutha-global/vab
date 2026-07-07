import type { Metadata } from "next";
import { ArtistListings } from "@/components/landing/ArtistListings";
import { FinalCTA } from "@/components/landing/FinalCTA";

export const metadata: Metadata = {
  title: "Verified Artists | VAB",
  description: "Browse VAB's verified artist directory — filter by genre, location, and price to find your next booking.",
};

export default function ArtistsPage() {
  return (
    <>
      <div className="pt-8" />
      <ArtistListings />
      <FinalCTA />
    </>
  );
}
