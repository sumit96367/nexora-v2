import Image from "next/image";
import { Suspense } from "react";
import dynamic from "next/dynamic";

const FeaturesSection = dynamic(() => import("@/components/home/FeaturesSection"));
const StatsSection = dynamic(() => import("@/components/home/StatsSection"));
const HowItWorksSection = dynamic(() => import("@/components/home/HowItWorksSection"));
const TestimonialsSection = dynamic(() => import("@/components/home/TestimonialsSection"));
const FAQSection = dynamic(() => import("@/components/home/FAQSection"));

import { HeroSection } from "@/components/blocks/hero-section-1";

export default function LandingPage() {
  return (
    <div className="relative">
      <div className="grid-background" />
      <HeroSection />
      <Suspense fallback={<div className="h-32 animate-pulse bg-[#111118]" />}>
        <FeaturesSection />
        <StatsSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <FAQSection />
      </Suspense>
    </div>
  );
}
