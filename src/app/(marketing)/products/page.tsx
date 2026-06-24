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
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "SoftwareApplication",
        "name": "SchMgtPortal",
        "operatingSystem": "Web-based",
        "applicationCategory": "EducationalApplication",
        "description": "A comprehensive school management portal for automated student records, result processing, and administrative governance.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "NGN",
          "description": "Contact for institutional pricing"
        }
      },
      {
        "@type": "SoftwareApplication",
        "name": "GenAlpha Hybrid CBT",
        "operatingSystem": "Windows/Web",
        "applicationCategory": "EducationalApplication",
        "description": "Advanced Computer Based Testing software that works offline and syncs results to the cloud.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "NGN",
          "description": "Contact for institutional pricing"
        }
      },
      {
        "@type": "SoftwareApplication",
        "name": "Attendance App",
        "operatingSystem": "Android/iOS/Web",
        "applicationCategory": "EducationalApplication",
        "description": "Real-time attendance tracking with instant notification system for schools and parents.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "NGN",
          "description": "Contact for institutional pricing"
        }
      }
    ]
  };

  return (
    <main className="bg-white overflow-x-hidden min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
