import Hero from "@/components/home/Hero";
import TrustedBy from "@/components/home/TrustedBy";
import Stats from "@/components/home/Stats";
import Benefits from "@/components/home/Benefits";
import HowItWorks from "@/components/home/HowItWorks";
import Industries from "@/components/home/Industries";
import DemoTeaser from "@/components/home/DemoTeaser";
import Features from "@/components/home/Features";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata = {
  title: "VoicePilot — Your AI Employee That Never Misses a Customer",
  description:
    "VoicePilot answers calls, qualifies leads, books appointments and works 24/7. See how an AI receptionist can grow your business.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Stats />
      <Benefits />
      <HowItWorks />
      <Industries />
      <DemoTeaser />
      <Features />
      <FinalCTA />
    </>
  );
}
