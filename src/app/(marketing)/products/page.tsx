import type { Metadata } from "next";
import { ProductHero } from "@/components/marketing/products/ProductHero";
import { SchMgtPortalSection } from "@/components/marketing/products/SchMgtPortalSection";
import { AssessmentSuite } from "@/components/marketing/products/AssessmentSuite";
import { AttendanceSection } from "@/components/marketing/products/AttendanceSection";
import { GenAlphaEdge } from "@/components/marketing/products/GenAlphaEdge";
import { ProductCTA } from "@/components/marketing/products/ProductCTA";

export const metadata: Metadata = {
  title: "Software Products | Engineering Excellence | GenAlpha EdTech",
  description:
    "Explore our unified school management software ecosystem. SchMgtPortal, Hybrid CBT, Attendance Tracking, and interactive learning tools built for modern schools.",
};

export default function ProductsPage() {
  return (
    <main className="bg-white overflow-x-hidden min-h-screen">
      {/* 1. Product Hero */}
      <ProductHero />

      {/* 2. Flagship Product: SchMgtPortal */}
      <SchMgtPortalSection />

      {/* 3. Assessment Suite: Hybrid CBT & Quiz App */}
      <AssessmentSuite />

      {/* 4. Operational Excellence: Attendance App */}
      <AttendanceSection />

      {/* 5. The GenAlpha Edge */}
      <GenAlphaEdge />

      {/* 6. The Book a Demo CTA */}
      <ProductCTA />
    </main>
  );
}
