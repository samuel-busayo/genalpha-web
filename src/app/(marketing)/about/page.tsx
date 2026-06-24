import type { Metadata } from "next";
import { AboutHero } from "@/components/marketing/about/AboutHero";
import { VisionMission } from "@/components/marketing/about/VisionMission";
import { WhatWeDo } from "@/components/marketing/about/WhatWeDo";
import { FinalCTA } from "@/components/marketing/about/FinalCTA";

export const metadata: Metadata = {
  title: "About Us | GenAlpha EdTech",
  description: "GenAlpha EdTech Solution Ltd is an innovative educational technology company focused on redefining how schools operate, deliver instruction, and manage academic systems.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden min-h-screen">
      
      {/* Section 1: The Hero (Identity & Purpose) */}
      <AboutHero />

      {/* Section 2: Foundation & Values (Vision, Mission, Core Principles) */}
      <VisionMission />

      {/* Section 4: What We Do (The Ecosystem) */}
      <WhatWeDo />

      {/* Section 7: Final CTA (The Switch Layout) */}
      <FinalCTA />
    </div>
  );
}
