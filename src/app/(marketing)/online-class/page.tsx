import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { OnlineClassHero } from "@/components/online-class/OnlineClassHero";
import { HowItWorks } from "@/components/online-class/HowItWorks";
import { FeaturedCourses } from "@/components/online-class/FeaturedCourses";
import { KYIExplainer } from "@/components/online-class/KYIExplainer";
import { CertificationSection } from "@/components/online-class/CertificationSection";
import { OnlineClassFAQ } from "@/components/online-class/OnlineClassFAQ";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { CheckCircle, Globe, Zap, Award, Users, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "GenAlpha Online Class | Live Tech Learning for Nigerian Students",
  description:
    "Join GenAlpha Online Class — live, instructor-led technology courses including Web Development, Python, Robotics, AI, Design and more. Register today.",
  alternates: {
    canonical: "/online-class",
  },
};

const WHY_GENALPHA = [
  {
    icon: <Users size={24} />,
    title: "Vetted Instructors",
    desc: "Every instructor passes a rigorous vetting process. You meet your instructor before lessons begin through our Know Your Instructor (KYI) session.",
  },
  {
    icon: <Globe size={24} />,
    title: "Learn from Anywhere",
    desc: "Nigeria, Canada, UK — our platform supports your timezone. Attend live classes from wherever you are.",
  },
  {
    icon: <Zap size={24} />,
    title: "Practical & Project-Based",
    desc: "No theory dumps. Every session is hands-on. You build real projects that go into your portfolio.",
  },
  {
    icon: <Clock size={24} />,
    title: "Flexible Schedules",
    desc: "Choose from multiple time windows. Class twice a week, on your preferred days.",
  },
  {
    icon: <CheckCircle size={24} />,
    title: "Progress Tracking",
    desc: "Parents and learners receive weekly progress reports. Always know exactly where you stand.",
  },
  {
    icon: <Award size={24} />,
    title: "Verified Certificates",
    desc: "Complete a course and earn a GenAlpha certificate with a QR code anyone can verify online.",
  },
];

const LEARNING_JOURNEY = [
  { step: "01", label: "Discover", desc: "Browse our course catalogue and find the right fit." },
  { step: "02", label: "Register", desc: "Submit your application in minutes." },
  { step: "03", label: "Get Matched", desc: "Admin reviews and matches you with the best instructor." },
  { step: "04", label: "Meet Instructor", desc: "Attend a free KYI session before committing." },
  { step: "05", label: "Start Learning", desc: "Attend live classes, submit assignments, track progress." },
  { step: "06", label: "Get Certified", desc: "Complete the course and earn a verified certificate." },
];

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

      {/* 4. Why Learn with GenAlpha */}
      <section id="why-genalpha" className="py-16 md:py-24 bg-[#F9FAFB]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 max-w-3xl mx-auto"
          >
            <div className="inline-block bg-secondary-container/10 px-6 py-2 rounded-full mb-4 border border-secondary-container/20">
              <p className="text-brand-blue font-label-caps tracking-[0.3em] font-black uppercase text-[10px]">WHY GENALPHA</p>
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl text-brand-blue leading-tight mb-4">
              A Platform Built Around the Learner
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg">
              Not a video library. Not a content dump. A live, human-led learning experience.
            </p>
          </MotionDiv>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_GENALPHA.map((item, i) => (
              <MotionDiv
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-outline-variant hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-blue/8 flex items-center justify-center text-brand-blue mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-brand-blue mb-2">{item.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* 5. KYI Explainer */}
      <KYIExplainer />

      {/* 6. Learning Journey */}
      <section id="learning-journey" className="py-16 md:py-24 bg-surface">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 max-w-3xl mx-auto"
          >
            <div className="inline-block bg-secondary-container/10 px-6 py-2 rounded-full mb-4 border border-secondary-container/20">
              <p className="text-brand-blue font-label-caps tracking-[0.3em] font-black uppercase text-[10px]">THE JOURNEY</p>
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl text-brand-blue leading-tight">
              Your Path to Mastery
            </h2>
          </MotionDiv>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEARNING_JOURNEY.map((item, i) => (
              <MotionDiv
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-white rounded-2xl p-6 border border-outline-variant overflow-hidden group hover:border-brand-blue/30 hover:shadow-md transition-all duration-300"
              >
                <div className="absolute -top-3 -right-3 text-[80px] font-black text-brand-blue/4 font-display select-none leading-none">
                  {item.step}
                </div>
                <span className="inline-block text-xs font-black font-display text-secondary-container bg-brand-blue px-3 py-1 rounded-full mb-4">
                  Step {item.step}
                </span>
                <h3 className="font-display font-bold text-lg text-brand-blue mb-2">{item.label}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Certification */}
      <CertificationSection />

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
      <section className="py-16 md:py-24 bg-brand-blue">
        <div className="max-w-[900px] mx-auto px-6 text-center">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-label-caps tracking-[0.3em] text-secondary-container text-[11px] font-black uppercase mb-4">GET STARTED TODAY</p>
            <h2 className="font-display font-black text-3xl md:text-5xl text-white leading-tight mb-6">
              Ready to Start Learning?
            </h2>
            <p className="text-white/75 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              Join learners from Nigeria and beyond building real tech skills with GenAlpha&apos;s live, instructor-led classes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/online-class/courses"
                className="px-8 py-4 bg-secondary-container text-brand-blue font-display font-black rounded-full text-sm hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Explore Classes
              </Link>
              <Link
                href="/online-class/register"
                className="px-8 py-4 bg-white/10 text-white font-display font-black rounded-full text-sm border border-white/20 hover:bg-white/20 transition-all duration-200"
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
