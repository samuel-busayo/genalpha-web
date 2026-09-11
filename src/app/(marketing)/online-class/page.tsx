import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { OnlineClassHero } from "@/components/online-class/OnlineClassHero";
import { HowItWorks } from "@/components/online-class/HowItWorks";
import { FeaturedCourses } from "@/components/online-class/FeaturedCourses";
import { WhyGenAlphaSection } from "@/components/online-class/WhyGenAlphaSection";
import { KYIExplainer } from "@/components/online-class/KYIExplainer";
import { JourneyAndCertification } from "@/components/online-class/JourneyAndCertification";
import { OnlineClassFAQ } from "@/components/online-class/OnlineClassFAQ";
import { MotionDiv } from "@/components/marketing/MotionWrapper";

export const metadata: Metadata = {
  title: "GenAlpha Online Class | Live Tech Learning for Nigerian Students",
  description:
    "Join GenAlpha Online Class — live, instructor-led technology courses including Web Development, Python, Robotics, AI, Design and more. Register today.",
  alternates: {
    canonical: "/online-class",
  },
};

export default function OnlineClassPage() {
  return (
    <div className="bg-background text-on-background overflow-x-hidden">
      {/* 1. Hero */}
      <OnlineClassHero />

      {/* 2. How It Works */}
      <HowItWorks />

      {/* 3. Featured Courses */}
      <section id="featured-courses" className="py-16 md:py-24 bg-surface">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 max-w-3xl mx-auto"
          >
            <div className="inline-block bg-secondary-container/10 px-6 py-2 rounded-full mb-4 border border-secondary-container/20">
              <p className="text-brand-blue font-label-caps tracking-[0.3em] font-black uppercase text-[10px]">COURSE CATALOGUE</p>
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl text-brand-blue leading-tight mb-4">
              Courses Built for the Digital Age
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
              Practical, live, instructor-led technology courses for learners aged 8 and up.
            </p>
          </MotionDiv>
          <FeaturedCourses />
          <div className="text-center mt-10">
            <Link
              href="/online-class/courses"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-brand-blue text-brand-blue font-display font-black text-sm hover:bg-brand-blue hover:text-white transition-all duration-300"
            >
              View All Courses →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Learn with GenAlpha (Transformed SchMgtPortal Showcase Style) */}
      <WhyGenAlphaSection />

      {/* 5. KYI Explainer */}
      <KYIExplainer />

      {/* 6. Journey To Skill Acquisition and Certification */}
      <JourneyAndCertification />

      {/* 8. FAQ */}
      <section id="faq" className="py-16 md:py-24 bg-surface">
        <div className="max-w-[900px] mx-auto px-6 md:px-12">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block bg-secondary-container/10 px-6 py-2 rounded-full mb-4 border border-secondary-container/20">
              <p className="text-brand-blue font-label-caps tracking-[0.3em] font-black uppercase text-[10px]">FAQ</p>
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl text-brand-blue leading-tight">
              Frequently Asked Questions
            </h2>
          </MotionDiv>
          <OnlineClassFAQ />
          <div className="text-center mt-8">
            <Link href="/online-class/faq" className="text-sm text-brand-blue font-semibold hover:underline">
              See all FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="py-16 md:py-24 bg-[#F8F9FB] border-t border-outline-variant/50">
        <div className="max-w-[900px] mx-auto px-6 text-center">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block bg-brand-blue/8 px-6 py-2 rounded-full mb-4 border border-brand-blue/15">
              <p className="text-brand-blue font-label-caps tracking-[0.3em] font-black uppercase text-[10px]">
                GET STARTED TODAY
              </p>
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl text-brand-blue leading-tight mb-6">
              Ready to Start Learning?
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              Join learners from Nigeria and beyond building real tech skills with GenAlpha&apos;s live, instructor-led classes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/online-class/courses"
                className="px-8 py-4 bg-brand-blue text-white font-display font-black rounded-full text-sm hover:scale-105 active:scale-95 transition-all duration-200 shadow-xl hover:shadow-2xl hover:bg-brand-blue/95"
              >
                Explore Courses
              </Link>
              <Link
                href="/online-class/register"
                className="px-8 py-4 bg-white text-brand-blue font-display font-black rounded-full text-sm border-2 border-outline-variant hover:border-brand-blue hover:bg-brand-blue/5 transition-all duration-200 shadow-xs"
              >
                Register for a Class
              </Link>
            </div>
          </MotionDiv>
        </div>
      </section>
    </div>
  );
}
