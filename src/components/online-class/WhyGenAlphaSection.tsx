"use client";

import Link from "next/link";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { ArrowRight, Sparkles } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const PILLARS = [
  {
    step: "01",
    tag: "LIVE COACHING",
    title: "Zero Recorded Filler",
    desc: "100% interactive live video coaching with real-time screen-sharing, pair-debugging, and instant feedback from your instructor.",
    icon: "video_camera_front",
  },
  {
    step: "02",
    tag: "RISK-FREE MATCH",
    title: "Meet Before You Commit",
    desc: "Attend a free, live 1-on-1 Know Your Instructor (KYI) video session to verify compatibility and set learning goals before enrolling.",
    icon: "handshake",
  },
  {
    step: "03",
    tag: "PROJECT-FIRST",
    title: "Build for Production",
    desc: "Write clean code, design accessible interfaces, and assemble electronic circuits that build a standout portfolio on GitHub.",
    icon: "terminal",
  },
  {
    step: "04",
    tag: "GLOBAL VALUE",
    title: "Instant QR Validation",
    desc: "Graduate with accredited GenAlpha credentials featuring tamper-proof QR codes verifiable by schools and employers worldwide.",
    icon: "workspace_premium",
  },
];

const ADVANTAGES = [
  {
    pathIndex: 0,
    icon: "psychology",
    title: "Vetted & Empathetic Instructors",
    desc: "Every mentor passes comprehensive subject assessments and pedagogical screening, delivering patient, high-caliber guidance.",
  },
  {
    pathIndex: 1,
    icon: "public",
    title: "Global Timezone Adaptability",
    desc: "From Lagos and Accra to London, Toronto, and Dallas — live class sessions sync smoothly with your family's routine and school calendar.",
  },
  {
    pathIndex: 2,
    icon: "developer_mode",
    title: "Practical & Project-Based",
    desc: "No passive lecture slides. You write real code, wire hardware schematics, and build production-grade projects from day one.",
  },
  {
    pathIndex: 3,
    icon: "schedule",
    title: "Customized Schedules & Pacing",
    desc: "Learn at your optimal speed: choose 1, 2, or 3+ sessions per week based on your workload without academic burnout.",
  },
  {
    pathIndex: 4,
    icon: "monitoring",
    title: "Weekly Progress Reports",
    desc: "Parents and learners receive detailed weekly evaluations, attendance analytics, and milestone updates after every completed module.",
  },
  {
    pathIndex: 5,
    icon: "verified",
    title: "Tamper-Proof QR Certification",
    desc: "Complete your capstone and earn a verified GenAlpha certificate with an instant QR validation link for university and career portfolios.",
  },
];

export function WhyGenAlphaSection() {
  return (
    <section id="why-genalpha" className="bg-brand-blue pt-20 md:pt-28 pb-20 md:pb-32 relative overflow-hidden text-white">
      {/* Subtle Ambient Radial Glows */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,215,0,0.12)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(0,180,216,0.08)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-6 md:px-margin relative z-10">
        {/* 1. The Section Header & USP (Centered) */}
        <MotionDiv
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24 max-w-5xl mx-auto space-y-6"
        >
          <div className="space-y-4">
            <div className="inline-block bg-white/10 px-6 py-2 rounded-full border border-white/20 backdrop-blur-sm">
              <p className="text-secondary-container font-label-caps tracking-[0.12em] font-black uppercase text-[10px] md:text-xs">
                Why Learn with GenAlpha (Powered by Live Mentorship)
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-white leading-[1.1] font-black tracking-tight">
              A Platform Built Around the Learner. <br className="hidden md:block" />
              Live. Mentored. Project-First.
            </h2>
            <p className="font-body-md text-white/75 max-w-3xl mx-auto text-base md:text-lg leading-relaxed font-normal">
              Say goodbye to passive video playlists and isolated tutorials. With{" "}
              <span className="text-secondary-container font-bold">GenAlpha Online Class</span>, every learner is
              paired with vetted tech instructors for interactive, project-based live sessions tailored to their goals,
              timezone, and pace.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 pt-4 justify-center items-center">
            <Link href="/online-class/courses" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-3.5 bg-secondary-container text-brand-blue font-display text-sm md:text-base rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all font-black uppercase tracking-wider border-2 border-secondary-container/50 flex items-center justify-center gap-2">
                <span>Explore Course Catalog</span>
                <ArrowRight size={17} />
              </button>
            </Link>
            <Link href="/online-class/register" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-3.5 bg-white/5 backdrop-blur-xl border-2 border-white/20 text-white font-display text-sm md:text-base rounded-2xl transition-all hover:bg-white/15 hover:scale-105 font-black uppercase tracking-wider flex items-center justify-center gap-2">
                <span>Register for Classes</span>
              </button>
            </Link>
          </div>
        </MotionDiv>

        {/* 2. 4-Pillar Staggered Graphic Cards */}
        <div className="max-w-[1600px] mx-auto mb-20 md:mb-32">
          <MotionDiv
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 px-2 sm:px-4"
          >
            {PILLARS.map((item, i) => (
              <MotionDiv
                key={i}
                variants={itemVariants}
                className="relative flex flex-col items-center text-center gap-5 p-6 md:p-8 rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:bg-white/12 hover:scale-[1.04] hover:z-10 group shadow-lg"
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 bg-white/10 text-secondary-container transition-all duration-300 group-hover:bg-secondary-container group-hover:text-brand-blue group-hover:shadow-lg">
                  <span className="material-symbols-outlined text-3xl font-black">{item.icon}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-black tracking-widest uppercase text-white/45 transition-colors group-hover:text-secondary-container">
                      {item.tag} · {item.step}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-black text-white transition-colors">{item.title}</h4>
                  <p className="text-[13px] leading-relaxed text-white/65 transition-colors group-hover:text-white/95">
                    {item.desc}
                  </p>
                </div>
              </MotionDiv>
            ))}
          </MotionDiv>
        </div>

        {/* 3. Deep-Dive Feature Advantage Grid */}
        <div className="space-y-12 md:space-y-16">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-4 max-w-3xl mx-auto"
          >
            <h3 className="font-display text-2xl md:text-4xl text-white font-black tracking-tight">
              The GenAlpha Advantage. Crafted for Serious Learners.
            </h3>
            <div className="w-24 h-1.5 bg-secondary-container mx-auto rounded-full" />
            <p className="text-white/65 text-sm md:text-base leading-relaxed">
              Every detail of our digital learning environment is architected to give you an undeniable edge in modern tech skills.
            </p>
          </MotionDiv>

          <div className="relative py-8 md:py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 md:gap-y-16 relative z-10">
              {ADVANTAGES.map((feature, i) => (
                <MotionDiv
                  key={i}
                  initial={{ opacity: 0, scale: 0.7, y: 40 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 1, delay: feature.pathIndex * 0.15, ease: [0.16, 1, 0.3, 1] as const }}
                  className="relative group text-center flex flex-col items-center"
                >
                  {/* Prominent Numbered Icon Container */}
                  <div className="relative mb-6 md:mb-8">
                    <div className="w-20 md:w-24 h-20 md:h-24 rounded-[2rem] bg-white/5 border-2 border-white/10 flex items-center justify-center shadow-2xl group-hover:border-secondary-container group-hover:bg-white/10 transition-all duration-700 relative z-10 overflow-hidden">
                      {/* Inner Sheen Hover Effect */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                      <span className="material-symbols-outlined text-4xl md:text-5xl text-white group-hover:text-secondary-container font-black transition-colors">
                        {feature.icon}
                      </span>
                    </div>

                    {/* Enlarged Step Number Badge */}
                    <div className="absolute -top-3 -right-3 w-8 md:w-10 h-8 md:h-10 rounded-full bg-secondary-container text-brand-blue flex items-center justify-center text-[11px] md:text-xs font-black shadow-xl z-20 border-4 border-brand-blue">
                      {feature.pathIndex + 1}
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="space-y-2.5 max-w-[280px]">
                    <h4 className="font-display text-lg text-white font-black leading-tight group-hover:text-secondary-container transition-colors duration-500">
                      {feature.title}
                    </h4>
                    <p className="text-white/60 text-[13px] leading-relaxed font-medium group-hover:text-white/90 transition-colors">
                      {feature.desc}
                    </p>
                  </div>
                </MotionDiv>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
