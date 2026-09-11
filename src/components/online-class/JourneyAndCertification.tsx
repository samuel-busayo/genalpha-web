"use client";

import Link from "next/link";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import {
  Compass,
  UserPlus,
  UserCheck,
  Video,
  Code2,
  Award,
  Shield,
  Download,
  QrCode,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const JOURNEY_STEPS = [
  {
    step: "01",
    label: "Discover",
    desc: "Browse our curated course catalogue and find the tech track matching your goals.",
    icon: Compass,
  },
  {
    step: "02",
    label: "Register",
    desc: "Complete a simple 2-minute application with zero upfront payment required.",
    icon: UserPlus,
  },
  {
    step: "03",
    label: "Get Matched",
    desc: "Our academic team pairs you with a specialized, vetted tech instructor.",
    icon: UserCheck,
  },
  {
    step: "04",
    label: "Meet Instructor (KYI)",
    desc: "Attend a free 20-min live video test-drive to confirm teaching chemistry and pacing.",
    icon: Video,
  },
  {
    step: "05",
    label: "Live Learning",
    desc: "Attend weekly hands-on live classes, build real code, and solve practical challenges.",
    icon: Code2,
  },
  {
    step: "06",
    label: "Capstone & Certified",
    desc: "Complete your capstone project and earn a globally verifiable digital certificate.",
    icon: Award,
  },
];

export function JourneyAndCertification() {
  return (
    <section
      id="journey-and-certification"
      className="py-20 md:py-28 bg-brand-blue text-white relative overflow-hidden"
    >
      {/* Ambient Radial Lighting Accents */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-secondary-container/[0.04] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 space-y-16 md:space-y-20">
        {/* 1. Header: Section Title & Narrative */}
        <MotionDiv
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-4xl mx-auto space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-secondary-container/10 px-5 py-2 rounded-full border border-secondary-container/20">
            <Sparkles size={14} className="text-secondary-container" />
            <p className="text-secondary-container font-label-caps tracking-[0.25em] font-black uppercase text-[10px]">
              ROADMAP & CREDENTIALS
            </p>
          </div>

          <h2 className="font-display font-black text-3xl md:text-5xl text-white leading-tight">
            Journey To Skill Acquisition and Certification
          </h2>

          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-medium">
            From your very first orientation to an accredited, verifiable tech credential recognized by schools, employers, and global industry leaders.
          </p>
        </MotionDiv>

        {/* 2. Stage 1: The 6-Step Mastery Roadmap */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-pulse" />
              <span className="text-xs font-black uppercase tracking-widest text-secondary-container">
                Phase 1: The Learning Pathway
              </span>
            </div>
            <span className="text-white/40 text-xs hidden sm:inline">6 Progressive Milestones</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {JOURNEY_STEPS.map((item, i) => {
              const Icon = item.icon;
              const isLast = i === JOURNEY_STEPS.length - 1;

              return (
                <MotionDiv
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className={`relative rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between group ${
                    isLast
                      ? "bg-secondary-container/10 border-secondary-container/40 shadow-lg shadow-secondary-container/5 hover:border-secondary-container"
                      : "bg-white/[0.05] border-white/10 hover:border-white/30 hover:bg-white/[0.08]"
                  }`}
                >
                  {/* Step Watermark */}
                  <div className="absolute top-2 right-3 text-3xl font-black font-display text-white/[0.07] select-none group-hover:text-white/[0.12] transition-colors">
                    {item.step}
                  </div>

                  <div>
                    {/* Icon & Capsule */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isLast
                            ? "bg-secondary-container text-brand-blue"
                            : "bg-white/10 text-secondary-container group-hover:bg-white/15"
                        }`}
                      >
                        <Icon size={18} />
                      </div>
                      <span
                        className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          isLast
                            ? "bg-secondary-container text-brand-blue font-bold"
                            : "bg-white/10 text-white/70"
                        }`}
                      >
                        Step {item.step}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base text-white mb-2 group-hover:text-secondary-container transition-colors">
                      {item.label}
                    </h3>
                    <p className="text-white/65 text-xs leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>

                  {isLast && (
                    <div className="mt-4 pt-3 border-t border-secondary-container/20 flex items-center gap-1.5 text-[10px] font-bold text-secondary-container uppercase tracking-wider">
                      <Award size={12} />
                      <span>Culmination Point</span>
                    </div>
                  )}
                </MotionDiv>
              );
            })}
          </div>
        </div>

        {/* 3. Stage 2: The Verified Certificate Showcase */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-widest text-emerald-400">
                Phase 2: Verifiable Industry Credential
              </span>
            </div>
            <span className="text-white/40 text-xs hidden sm:inline">Online Verification Standard</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-white/[0.04] border border-white/10 p-6 md:p-10 rounded-3xl backdrop-blur-xs">
            {/* Left: Illuminated Certificate Mockup */}
            <div className="flex justify-center w-full min-w-0">
              <div className="w-full max-w-[480px] bg-[#FAF9F5] text-on-surface rounded-3xl p-2 border-2 border-secondary-container/60 shadow-2xl shadow-black/50 relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
                {/* Inner Decorative Border */}
                <div className="border border-secondary-container/30 rounded-2xl p-6 bg-white flex flex-col justify-between space-y-4 relative overflow-hidden">
                  {/* Subtle Background Watermark Seal */}
                  <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-secondary-container/5 rounded-full pointer-events-none" />

                  {/* Certificate Header */}
                  <div className="text-center space-y-2 border-b border-outline-variant/40 pb-4">
                    <div className="inline-flex items-center gap-1.5 bg-brand-blue text-secondary-container px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xs">
                      <Sparkles size={11} className="text-secondary-container" />
                      <span>Verified Certificate</span>
                    </div>
                    <p className="font-display text-[10px] uppercase tracking-[0.25em] font-black text-brand-blue/60">
                      GenAlpha EdTech Solutions
                    </p>
                    <p className="text-on-surface-variant text-xs italic">
                      This is to certify that
                    </p>
                    <h4 className="font-display font-black text-2xl sm:text-3xl text-brand-blue tracking-tight">
                      David Johnson
                    </h4>
                  </div>

                  {/* Certificate Body */}
                  <div className="text-center space-y-2 py-1">
                    <p className="text-on-surface-variant text-xs">has demonstrated practical mastery in</p>
                    <p className="font-display font-black text-lg text-brand-blue">
                      Frontend Web Development
                    </p>
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-800">
                      <span>Beginner Level</span>
                      <span>·</span>
                      <span>Capstone Approved</span>
                    </div>
                  </div>

                  {/* Certificate Verification Footer */}
                  <div className="border-t border-outline-variant/40 pt-4 flex items-center justify-between gap-3">
                    <div className="text-left space-y-0.5">
                      <p className="text-[10px] uppercase font-bold text-on-surface-variant/70 tracking-wider">
                        Certificate ID
                      </p>
                      <p className="font-mono text-xs font-black text-brand-blue">
                        GA-2026-000123
                      </p>
                      <p className="text-[10px] text-on-surface-variant/60">
                        Issued: Sept 10, 2026
                      </p>
                    </div>

                    {/* QR Code */}
                    <div className="w-14 h-14 p-1.5 bg-surface-container rounded-xl border border-outline-variant/60 flex items-center justify-center shrink-0">
                      <QrCode size={28} className="text-brand-blue" />
                    </div>
                  </div>

                  {/* Tamper-proof banner at bottom */}
                  <div className="bg-secondary-container/20 -mx-6 -mb-6 mt-2 px-4 py-2.5 flex items-center justify-center gap-1.5 border-t border-secondary-container/30">
                    <Shield size={12} className="text-brand-blue shrink-0" />
                    <span className="text-[10px] font-bold text-brand-blue truncate">
                      Verify at genalphaedtech.com/verify/GA-2026-000123
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Credential Authenticity Perks & CTA */}
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-secondary-container font-label-caps">
                  AUTHENTIC & ACCREDITED
                </span>
                <h3 className="font-display font-black text-2xl md:text-4xl text-white leading-tight mt-1 mb-3">
                  Earn a Certificate That Opens Real Opportunities
                </h3>
                <p className="text-white/75 text-sm md:text-base leading-relaxed">
                  Every GenAlpha certificate is backed by tangible, real-world projects and embedded with a permanent, tamper-proof verification ID. Anyone — schools, universities, or global employers — can instantly validate your learner&apos;s achievement.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    icon: Shield,
                    title: "Publicly Verifiable",
                    desc: "Scan the QR code or enter the ID on our verification page for instant authenticity.",
                  },
                  {
                    icon: Download,
                    title: "Downloadable PDF",
                    desc: "Export high-resolution certificates ready for school portfolios, CVs, and LinkedIn.",
                  },
                  {
                    icon: Award,
                    title: "Project-Backed",
                    desc: "Awarded solely upon successfully building and submitting a functional capstone project.",
                  },
                ].map((perk) => {
                  const PerkIcon = perk.icon;
                  return (
                    <div
                      key={perk.title}
                      className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-white/20 transition-all space-y-2"
                    >
                      <div className="w-8 h-8 rounded-lg bg-secondary-container/15 text-secondary-container flex items-center justify-center">
                        <PerkIcon size={16} />
                      </div>
                      <p className="font-display font-bold text-white text-sm">
                        {perk.title}
                      </p>
                      <p className="text-white/60 text-xs leading-relaxed">
                        {perk.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Bottom CTA Row */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/online-class/register"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary-container text-brand-blue font-display font-black rounded-2xl text-sm hover:scale-105 active:scale-95 transition-all shadow-xl hover:shadow-secondary-container/20 shrink-0"
                >
                  <span>Start Your Journey to Certification</span>
                  <ArrowRight size={18} />
                </Link>

                <div className="flex items-center gap-2 text-white/60 text-xs">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>Includes free live KYI session before you commit</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
