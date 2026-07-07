import { Hero } from "@/components/landing/Hero";
import { DualProfiles } from "@/components/landing/DualProfiles";
import { FeatureGrid } from "@/components/landing/FeatureGrid";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Membership } from "@/components/landing/Membership";
import { Testimonials } from "@/components/landing/Testimonials";
import { FinalCTA } from "@/components/landing/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <DualProfiles />
      <FeatureGrid />
      <HowItWorks />
      <Membership />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
