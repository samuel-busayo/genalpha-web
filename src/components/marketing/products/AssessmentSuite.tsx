"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { CheckCircle2, Zap, Trophy, WifiOff, Download, X, Mail, ArrowRight } from "lucide-react";

export function AssessmentSuite() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      try {
        const response = await fetch('/api/downloads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: "User", email, software: "GenAlpha Quiz Master" }),
        });
        
        if (response.ok) {
          setIsSubmitted(true);
          setTimeout(() => {
            setShowDropdown(false);
            setIsSubmitted(false);
            setEmail("");
          }, 4000);
        }
      } catch (err) {
        console.error("Download request failed:", err);
      }
    }
  };

  return (
    <section id="assessment" className="py-24 bg-[#F8F9FA] overflow-hidden">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-24 max-w-6xl mx-auto">
          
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
                src="/images/cbt_app.webp" 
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

            <div className="mt-12 relative h-64 rounded-2xl shadow-2xl border border-white/10">
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <Image 
                  src="/images/quiz_app.webp" 
                  alt="GenAlpha Quiz App on Smartphone" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-brand-blue/20 mix-blend-multiply" />
              </div>
              
              {/* Floating Download Action Area */}
              <div className="absolute top-2 right-2 md:top-4 md:right-4 z-30 flex flex-col items-end gap-2">
                <button 
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="bg-white text-brand-blue px-4 py-2.5 rounded-xl font-display font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-2xl hover:scale-105 hover:bg-secondary-container transition-all group/btn"
                >
                  {showDropdown ? <X className="w-4 h-4" /> : <Download className="w-4 h-4 group-hover/btn:animate-bounce" />}
                  {showDropdown ? "Close" : "Download App"}
                </button>

                <AnimatePresence>
                  {showDropdown && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className="w-[260px] xs:w-72 bg-white rounded-2xl p-4 xs:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-black/5"
                    >
                      {!isSubmitted ? (
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div className="space-y-2">
                            <h4 className="font-display font-black text-brand-blue text-xs uppercase">Get The Download Link</h4>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-blue/30" />
                              <input 
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="enter email"
                                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-brand-blue/10 bg-brand-blue/5 text-sm outline-none focus:border-brand-blue transition-all"
                              />
                            </div>
                          </div>
                          <button 
                            type="submit"
                            className="w-full bg-brand-blue text-white py-2.5 rounded-lg font-display font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brand-blue/90 transition-colors"
                          >
                            Send Link <ArrowRight className="w-3 h-3" />
                          </button>
                        </form>
                      ) : (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-center py-2 space-y-2"
                        >
                          <CheckCircle2 className="w-8 h-8 text-green-500 mx-auto" />
                          <p className="text-xs font-bold text-brand-blue leading-tight">Link Sent! Check your inbox.</p>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </MotionDiv>

        </div>
      </div>
    </section>
  );
}
