import type { Metadata } from "next";
import { ChartedSongs } from "@/components/landing/ChartedSongs";
import { FinalCTA } from "@/components/landing/FinalCTA";

export const metadata: Metadata = {
  title: "Charted Songs | VAB",
  description: "The VAB Top 10 — booking demand and listener momentum, ranked weekly across every genre on the platform.",
};

export default function ChartsPage() {
  return (
    <>
      <div className="pt-8" />
      <ChartedSongs />
      <FinalCTA />
    </>
  );
}
