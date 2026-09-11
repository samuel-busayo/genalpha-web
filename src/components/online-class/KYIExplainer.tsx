"use client";

import Link from "next/link";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import {
  UserCheck,
  Target,
  Laptop,
  ShieldCheck,
  ArrowRight,
  Video,
  CheckCircle2,
  RefreshCw,
  Sparkles,
} from "lucide-react";

export function KYIExplainer() {
  return (
    <section
      id="kyi"
      className="py-20 md:py-28 bg-[#F8F9FB] border-y border-outline-variant/50 relative overflow-hidden text-on-background"
    >
      {/* Subtle Background Lighting Accent */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-blue/[0.03] rounded-full -translate-y-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary-container/[0.08] rounded-full translate-y-1/2 blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 space-y-14 md:space-y-18">
        {/* 1. Centered Header & Value Proposition */}
        <MotionDiv
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-4xl mx-auto space-y-4"
        >
          {/* Pill Tag */}
          <div className="inline-flex items-center gap-2 bg-brand-blue/8 px-4 py-1.5 rounded-full border border-brand-blue/15">
            <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
            <p className="text-brand-blue font-label-caps tracking-[0.2em] font-black uppercase text-[10px]">
              KNOW YOUR INSTRUCTOR (KYI)
            </p>
          </div>

          {/* Headline */}
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-brand-blue leading-[1.15] tracking-tight">
            Meet Your Mentor Before You Commit.{" "}
            <span className="text-primary block sm:inline">Always Free & Risk-Free.</span>
          </h2>

          {/* Subtitle */}
          <p className="text-on-surface-variant text-base md:text-lg leading-relaxed font-normal max-w-3xl mx-auto">
            We believe great tech education begins with the right human connection. Every learner gets a
            complimentary 1-on-1 Know Your Instructor (KYI) video session with their matched mentor before any tuition
            begins.
          </p>
        </MotionDiv>

        {/* 2. 3-Column Core Value Cards (Centered Grid) */}
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          <div className="flex flex-col items-start p-6 rounded-3xl bg-white border border-outline-variant/70 shadow-xs hover:border-brand-blue/30 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-brand-blue/8 text-brand-blue flex items-center justify-center shrink-0 mb-4 border border-brand-blue/10">
              <UserCheck size={22} />
            </div>
            <h4 className="font-display font-bold text-base md:text-lg text-brand-blue mb-2">
              1. Personal Chemistry Fit
            </h4>
            <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed">
              Speak face-to-face, experience the mentor&apos;s communication style and patience, and ensure learner and
              instructor click before getting started.
            </p>
          </div>

          <div className="flex flex-col items-start p-6 rounded-3xl bg-white border border-outline-variant/70 shadow-xs hover:border-brand-blue/30 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-brand-blue/8 text-brand-blue flex items-center justify-center shrink-0 mb-4 border border-brand-blue/10">
              <Target size={22} />
            </div>
            <h4 className="font-display font-bold text-base md:text-lg text-brand-blue mb-2">
              2. Goals & Pacing Alignment
            </h4>
            <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed">
              Discuss current skill level, brainstorm dream projects, and tailor the weekly lesson pacing to your school
              or family routine.
            </p>
          </div>

          <div className="flex flex-col items-start p-6 rounded-3xl bg-white border border-outline-variant/70 shadow-xs hover:border-brand-blue/30 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-brand-blue/8 text-brand-blue flex items-center justify-center shrink-0 mb-4 border border-brand-blue/10">
              <Laptop size={22} />
            </div>
            <h4 className="font-display font-bold text-base md:text-lg text-brand-blue mb-2">
              3. Frictionless Workspace Setup
            </h4>
            <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed">
              Verify camera, microphone, screen-sharing, and code editor ahead of time so Day 1 of class runs smoothly
              with zero technical friction.
            </p>
          </div>
        </MotionDiv>

        {/* 3. Horizontal KYI Session Live Experience Mockup Card (Below, Centered) */}
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-5xl mx-auto w-full"
        >
          <div className="bg-white rounded-[2rem] border border-outline-variant shadow-xl overflow-hidden">
            {/* Horizontal Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 md:px-8 py-3.5 bg-surface-container-low/70 border-b border-outline-variant/50">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">
                  Live KYI Session Experience
                </span>
                <span className="hidden sm:inline text-on-surface-variant/40">·</span>
                <span className="hidden sm:inline text-xs text-on-surface-variant">20-Minute Video Orientation</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
                  100% Free
                </span>
                <span className="text-on-surface-variant text-[11px] hidden sm:inline">No Card Required</span>
              </div>
            </div>

            {/* Horizontal 3-Column Content Body */}
            <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Col 1: Instructor Profile (4 cols) */}
              <div className="lg:col-span-4 relative overflow-hidden rounded-2xl bg-white border border-outline-variant/50 shadow-2xs group hover:border-brand-blue/40 transition-all flex flex-col">
                {/* Horizontal Badge at Top */}
                <div
                  className="w-full bg-brand-blue px-3.5 py-1.5 flex items-center justify-between border-b border-brand-blue/30 select-none"
                  title="View your instructor details"
                >
                  <span className="text-[9px] font-black uppercase tracking-wider text-secondary-container">
                    View your instructor details
                  </span>
                  <span className="text-[9px] text-white/70 font-semibold">
                    Verified Mentor
                  </span>
                </div>

                <div className="p-4 flex items-center gap-3.5 flex-1">
                  <div className="w-14 h-14 rounded-2xl bg-brand-blue text-secondary-container flex items-center justify-center font-black text-2xl shadow-inner shrink-0">
                    S
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <p className="text-brand-blue font-bold text-base truncate">Samuel Adeleke</p>
                      <span className="text-emerald-600 text-xs font-black" title="Verified Instructor">✓</span>
                    </div>
                    <p className="text-on-surface-variant text-xs truncate">Frontend & Python Specialist</p>
                    <div className="flex items-center gap-2 pt-0.5 text-xs">
                      <span className="text-amber-500 font-bold">★ 5.0</span>
                      <span className="text-on-surface-variant/60 text-[11px]">· 4+ yrs teaching</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-brand-blue font-semibold pt-1">
                      <Video size={12} />
                      <span>WAT (Lagos/London)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Col 2: 20-Minute Agenda Breakdown (5 cols) */}
              <div className="lg:col-span-5 space-y-2.5">
                <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Inside Your 20-Minute Session
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2.5 p-2 rounded-xl bg-surface-container-low/40 border border-outline-variant/30">
                    <span className="w-5 h-5 rounded-full bg-brand-blue/10 text-brand-blue text-[10px] font-bold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <span className="text-on-surface font-medium truncate">Meet & Greet + Learner Interests</span>
                    <span className="ml-auto text-on-surface-variant text-[11px] font-semibold shrink-0">5 min</span>
                  </div>
                  <div className="flex items-center gap-2.5 p-2 rounded-xl bg-surface-container-low/40 border border-outline-variant/30">
                    <span className="w-5 h-5 rounded-full bg-brand-blue/10 text-brand-blue text-[10px] font-bold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <span className="text-on-surface font-medium truncate">Syllabus Review & Target Projects</span>
                    <span className="ml-auto text-on-surface-variant text-[11px] font-semibold shrink-0">10 min</span>
                  </div>
                  <div className="flex items-center gap-2.5 p-2 rounded-xl bg-surface-container-low/40 border border-outline-variant/30">
                    <span className="w-5 h-5 rounded-full bg-brand-blue/10 text-brand-blue text-[10px] font-bold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <span className="text-on-surface font-medium truncate">Audio, IDE & Schedule Q&A</span>
                    <span className="ml-auto text-on-surface-variant text-[11px] font-semibold shrink-0">5 min</span>
                  </div>
                </div>
              </div>

              {/* Col 3: Post-Session Freedom Choice (3 cols) */}
              <div className="lg:col-span-3 space-y-3 p-4 rounded-2xl bg-surface-container-low/30 border border-outline-variant/40 text-center flex flex-col justify-center">
                <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  After Session, You Decide:
                </p>
                <div className="space-y-2">
                  <div className="w-full py-2 px-3 bg-brand-blue text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-xs">
                    <CheckCircle2 size={13} className="text-secondary-container" />
                    <span>Confirm Mentor</span>
                  </div>
                  <div className="w-full py-2 px-3 bg-white text-on-surface text-xs font-semibold rounded-xl border border-outline-variant/60 flex items-center justify-center gap-1.5 shadow-2xs">
                    <RefreshCw size={11} className="text-on-surface-variant" />
                    <span>Try Another</span>
                  </div>
                </div>
                <p className="text-[10px] text-on-surface-variant/80">Zero obligation to enroll.</p>
              </div>
            </div>

            {/* Horizontal Bottom Bar: Guarantee Badge & CTA Side by Side Centered */}
            <div className="px-6 md:px-8 py-4 bg-surface-container-low/50 border-t border-outline-variant/40 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              {/* Guarantee Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-950 text-xs sm:text-sm font-semibold shadow-2xs">
                <ShieldCheck size={16} className="text-emerald-700 shrink-0" />
                <span>100% Chemistry Guarantee: Switch instructors anytime at zero cost.</span>
              </div>

              {/* Main CTA Button */}
              <Link
                href="/online-class/register"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-brand-blue text-white font-display font-bold text-xs sm:text-sm hover:scale-105 active:scale-95 transition-all shadow-md hover:shadow-lg hover:bg-brand-blue/95 shrink-0"
              >
                <span>Register to Get Matched for KYI</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
