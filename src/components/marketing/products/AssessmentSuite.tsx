"use client";

import Image from "next/image";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { CheckCircle2, Zap, Trophy, WifiOff } from "lucide-react";

export function AssessmentSuite() {
  return (
    <section className="py-24 bg-[#F8F9FA] overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
        
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="font-display text-xs font-black text-brand-blue/40 uppercase tracking-[0.4em]">
            Assessment Suite
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-black text-brand-blue tracking-tight">
            Formal Exams <span className="text-brand-blue/20">&</span> Classroom Fun.
          </h2>
          <p className="text-on-background/60 text-lg font-medium">
            Whether it's high-stakes examinations or competitive classroom learning, 
            our assessment tools are engineered for performance and engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Card A: Hybrid CBT App */}
          <MotionDiv
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-white rounded-[3rem] p-8 md:p-12 overflow-hidden shadow-xl border border-black/5 hover:border-brand-blue/20 transition-all flex flex-col justify-between min-h-[600px]"
          >
            <div className="space-y-8 relative z-10">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/5 text-brand-blue text-xs font-black uppercase tracking-widest">
                  <WifiOff className="w-3 h-3" /> Offline First
                </div>
                <h3 className="font-display text-3xl font-black text-brand-blue">The Hybrid CBT App</h3>
                <p className="text-on-background/60 font-medium leading-relaxed">
                  Reliable digital exams that don't crash when the internet fails. Students log in online, 
                  take the exam offline, and submit when reconnected. 
                </p>
              </div>

              <ul className="space-y-4">
                {[
                  "Direct sync with SchMgtPortal",
                  "AI-powered exam monitoring",
                  "Instant auto-grading engine",
                  "Zero internet required during exam"
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium text-brand-blue/80">
                    <CheckCircle2 className="w-5 h-5 text-secondary-container fill-brand-blue" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 relative h-64 rounded-2xl overflow-hidden shadow-2xl border border-black/5">
              <Image 
                src="/images/cbt_desktop_mockup.png" 
                alt="Hybrid CBT Desktop Interface" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </MotionDiv>

          {/* Card B: GenAlpha Quiz App */}
          <MotionDiv
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative bg-brand-blue rounded-[3rem] p-8 md:p-12 overflow-hidden shadow-xl border border-white/5 hover:border-secondary-container/20 transition-all flex flex-col justify-between min-h-[600px]"
          >
            {/* Animated Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-container/10 blur-[100px] rounded-full" />
            
            <div className="space-y-8 relative z-10">
              <div className="space-y-4 text-white">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-secondary-container text-xs font-black uppercase tracking-widest">
                  <Trophy className="w-3 h-3" /> Gamified
                </div>
                <h3 className="font-display text-3xl font-black">GenAlpha Quiz App</h3>
                <p className="text-white/60 font-medium leading-relaxed">
                  Gamify the classroom. An interactive tool for quick quizzes and competitive learning 
                  with build-up phases, impact drops, and celebration loops.
                </p>
              </div>

              <ul className="space-y-4">
                {[
                  "Live classroom leaderboards",
                  "High-stakes impact animations",
                  "Customizable question banks",
                  "Instant student feedback loops"
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium text-white/80">
                    <Zap className="w-5 h-5 text-secondary-container fill-secondary-container" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 relative h-64 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              {/* Using same image but focus on the phone part if possible, or just reuse */}
              <Image 
                src="/images/assessment_suite.png" 
                alt="GenAlpha Quiz App on Smartphone" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-brand-blue/20 mix-blend-multiply" />
            </div>
          </MotionDiv>

        </div>
      </div>
    </section>
  );
}
