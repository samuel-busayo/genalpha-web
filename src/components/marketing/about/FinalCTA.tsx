"use client";

import Link from "next/link";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { motion } from "framer-motion";
import { ChevronRight, ArrowRight, Play, Handshake, MonitorCheck } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-white">
      <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
        
        {/* Section Title (Consistent with What We Do) */}
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="font-display text-[10px] md:text-xs font-black text-brand-blue/60 uppercase tracking-[0.4em] mb-2">
            The Next Step
          </h2>
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.05,
                },
              },
            }}
            className="flex justify-center"
          >
            <h3 className="font-display text-3xl md:text-4xl font-black text-brand-blue tracking-tight flex flex-wrap justify-center">
              {"Partner With Us ".split(" ").map((word, i) => (
                <span key={i} className="inline-block whitespace-nowrap mr-[0.25em]">
                  {word.split("").map((char, j) => (
                    <motion.span
                      key={j}
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      transition={{ duration: 0.3 }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ))}
              <span className="inline-block whitespace-nowrap">
                {"Now".split("").map((char, j) => (
                  <motion.span
                    key={j}
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.3 }}
                    className="inline-block text-secondary-container"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h3>
          </MotionDiv>
        </div>

        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-black/5">
          
          {/* Main Grid Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
            
            {/* Left Side: The "Old Way" (Soft Gray) */}
            <div className="relative bg-[#F3F4F6] p-12 md:p-20 flex flex-col justify-between space-y-12">
              <div className="space-y-4">
                <span className="font-display text-[10px] font-black text-brand-blue/40 uppercase tracking-[0.3em]">
                  The Challenge
                </span>
                <MotionDiv
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{ visible: { transition: { staggerChildren: 0.02 } } }}
                >
                  <h3 className="font-display text-3xl md:text-4xl font-black text-brand-blue leading-tight flex flex-wrap">
                    {"Still struggling with manual results, slow portals, and outdated tech?".split(" ").map((word, i) => (
                      <span key={i} className="inline-block whitespace-nowrap mr-[0.25em]">
                        {word.split("").map((char, j) => (
                          <motion.span
                            key={j}
                            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                            transition={{ duration: 0.3 }}
                            className="inline-block"
                          >
                            {char}
                          </motion.span>
                        ))}
                      </span>
                    ))}
                  </h3>
                </MotionDiv>
                <MotionDiv
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{ visible: { transition: { staggerChildren: 0.01, delayChildren: 0.5 } } }}
                >
                  <p className="text-on-background/60 text-lg font-medium flex flex-wrap">
                    {"Don't let your school get stuck in the past.".split(" ").map((word, i) => (
                      <span key={i} className="inline-block whitespace-nowrap mr-[0.25em]">
                        {word.split("").map((char, j) => (
                          <motion.span
                            key={j}
                            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                            className="inline-block"
                          >
                            {char}
                          </motion.span>
                        ))}
                      </span>
                    ))}
                  </p>
                </MotionDiv>
              </div>
              {/* Invisible spacer to match the button area on the right */}
              <div className="hidden lg:block h-32" aria-hidden="true" />
            </div>

            {/* Right Side: The "GenAlpha Way" (Brand Deep Blue) */}
            <div className="relative bg-brand-blue p-12 md:p-20 flex flex-col justify-between space-y-12 text-white">
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.1)_0%,transparent_70%)] pointer-events-none" />
              
              <div className="relative z-10 space-y-4">
                <span className="font-display text-[10px] font-black text-secondary-container uppercase tracking-[0.3em]">
                  The Solution
                </span>
                <MotionDiv
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{ visible: { transition: { staggerChildren: 0.03 } } }}
                >
                  <h3 className="font-display text-3xl md:text-4xl font-black text-white leading-tight flex flex-wrap">
                    {"Step into the future of education today.".split(" ").map((word, i) => (
                      <span key={i} className="inline-block whitespace-nowrap mr-[0.25em]">
                        {word.split("").map((char, j) => (
                          <motion.span
                            key={j}
                            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                            transition={{ duration: 0.3 }}
                            className="inline-block"
                          >
                            {char}
                          </motion.span>
                        ))}
                      </span>
                    ))}
                  </h3>
                </MotionDiv>
                <MotionDiv
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{ visible: { transition: { staggerChildren: 0.01, delayChildren: 1 } } }}
                >
                  <p className="text-white/70 text-lg font-medium flex flex-wrap">
                    {"Professional systems. Seasoned instructors.".split(" ").map((word, i) => (
                      <span key={i} className="inline-block whitespace-nowrap mr-[0.25em]">
                        {word.split("").map((char, j) => (
                          <motion.span
                            key={j}
                            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                            className="inline-block"
                          >
                            {char}
                          </motion.span>
                        ))}
                      </span>
                    ))}
                    <span className="w-full h-0" aria-hidden="true" />
                    {"100% Practical learning.".split(" ").map((word, i) => (
                      <span key={i} className="inline-block whitespace-nowrap mr-[0.25em]">
                        {word.split("").map((char, j) => (
                          <motion.span
                            key={j}
                            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                            className="inline-block"
                          >
                            {char}
                          </motion.span>
                        ))}
                      </span>
                    ))}
                  </p>
                </MotionDiv>
              </div>

              {/* The Solution Bridge (Positioned inside Solution Pane) */}
              <MotionDiv
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative z-20 hidden lg:flex flex-col space-y-4 pt-8 border-t border-white/10"
              >
                <div className="flex items-center gap-4">
                  {/* 2. Book a Free Demo (Most Prominent) */}
                  <Link href="/contact?type=demo" className="flex-1">
                    <button className="w-full h-16 flex items-center justify-center gap-2 px-6 rounded-xl bg-secondary-container text-brand-blue font-display text-[10px] font-black uppercase tracking-wider shadow-lg shadow-secondary-container/10 hover:scale-[1.02] transition-all group">
                      <Play className="w-3.5 h-3.5 fill-brand-blue group-hover:scale-110 transition-transform" />
                      Book a Free Demo
                    </button>
                  </Link>
                  
                  {/* 1. Get Your School Portal (Direct Product Link) */}
                  <Link href="https://schmgtportal.com" target="_blank" rel="noopener noreferrer" className="flex-1">
                    <button className="w-full h-16 flex items-center justify-center gap-2 px-6 rounded-xl border-2 border-white/20 text-white font-display text-[10px] font-black uppercase tracking-wider hover:bg-white/5 transition-all group">
                      <MonitorCheck className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                      Get Your School Portal
                    </button>
                  </Link>
                </div>

                {/* 3. Bring GenAlpha to Your School */}
                <Link href="/contact?type=onboarding" className="group flex items-center justify-center gap-2 py-2">
                  <span className="text-white/60 font-display text-[10px] font-black uppercase tracking-widest group-hover:gap-4 group-hover:text-white transition-all flex items-center gap-2">
                    Bring GenAlpha to Your School <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              </MotionDiv>
            </div>
          </div>

          <div className="lg:hidden bg-white p-8 flex flex-col gap-6">
             <Link href="/contact?type=demo">
                <button className="w-full flex items-center justify-center gap-2 px-6 py-5 rounded-2xl bg-secondary-container text-brand-blue font-display text-base font-black uppercase tracking-wider shadow-xl shadow-secondary-container/20">
                  <Play className="w-4 h-4 fill-brand-blue" />
                  Book a Free Demo
                </button>
              </Link>
              <Link href="https://schmgtportal.com" target="_blank" rel="noopener noreferrer">
                <button className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl border-2 border-brand-blue/10 text-brand-blue font-display text-sm font-black uppercase tracking-wider">
                  <MonitorCheck className="w-4 h-4" />
                  Get Your School Portal
                </button>
              </Link>
              <Link href="/contact?type=onboarding" className="text-center">
                <span className="inline-flex items-center gap-2 text-brand-blue font-display text-xs font-black uppercase tracking-wider">
                  Bring GenAlpha to Your School <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
