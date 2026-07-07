import type { Metadata } from "next";
import { TopBookings } from "@/components/landing/TopBookings";
import { FinalCTA } from "@/components/landing/FinalCTA";

export const metadata: Metadata = {
  title: "Top Bookings | VAB",
  description: "The most-booked verified artists on VAB, ranked by bookings, reviews, cost, location, and genre.",
};

export default function TopBookingsPage() {
  return (
    <>
      <div className="pt-8" />
      <TopBookings />
      <FinalCTA />
    </>
  );
}
