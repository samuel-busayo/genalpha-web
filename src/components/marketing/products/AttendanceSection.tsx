"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { MousePointerClick, BarChart3, Clock, Download, X, Mail, ArrowRight, CheckCircle2 } from "lucide-react";

export function AttendanceSection() {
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
          body: JSON.stringify({ name: "User", email, software: "GenAlpha CBT App" }),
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
    <section id="attendance" className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
        <div className="bg-brand-blue rounded-[3rem] p-12 md:p-20 overflow-hidden relative group">
          {/* Decorative background circle */}
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary-container/5 rounded-full blur-[80px]" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            
            {/* Visual: Desktop Mockup */}
            <MotionDiv
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-video lg:aspect-auto lg:h-full flex items-center justify-center"
            >
              <div className="relative w-full lg:h-full aspect-video lg:aspect-auto rounded-[2rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border-4 border-white/10">
                <Image
                  src="/images/attendance_pic.webp"
                  alt="Attendance Management Desktop Application"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              
              {/* Floating Download Action Area */}
              <div className="absolute top-4 left-2 md:top-10 md:-left-6 z-30 flex flex-col items-start gap-2">
                <button 
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="bg-white text-brand-blue p-4 rounded-2xl shadow-2xl flex items-center gap-3 group/btn border border-black/5 hover:scale-105 transition-all"
                >
                  <div className="p-2 rounded-xl bg-secondary-container text-brand-blue group-hover/btn:bg-brand-blue group-hover/btn:text-white transition-colors">
                    {showDropdown ? <X className="w-5 h-5" /> : <Download className="w-5 h-5 group-hover/btn:animate-bounce" />}
                  </div>
                  <span className="font-display font-black text-brand-blue text-sm uppercase tracking-tight">
                    {showDropdown ? "Close" : "Download App"}
                  </span>
                </button>

                <AnimatePresence>
                  {showDropdown && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -10, scale: 0.95 }}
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
                                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-brand-blue/10 bg-brand-blue/5 text-sm outline-none focus:border-brand-blue transition-all font-medium"
                              />
                            </div>
                          </div>
                          <button 
                            type="submit"
                            className="w-full bg-brand-blue text-white py-2.5 rounded-lg font-display font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brand-blue/90 transition-colors shadow-lg shadow-brand-blue/20"
                          >
                            Send Me The Link <ArrowRight className="w-3 h-3" />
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
            </MotionDiv>

            {/* Content Area */}
            <div className="text-white space-y-10">
              <div className="space-y-4">
                <span className="font-display text-xs font-black text-secondary-container uppercase tracking-[0.4em]">
                  Operational Excellence
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                  Smart Attendance Tracking.
                </h2>
                <p className="text-white/60 text-lg font-medium leading-relaxed">
                  Move away from paper registers. Track student and teacher attendance with a few clicks on your dedicated desktop application.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-secondary-container">
                    <BarChart3 className="w-6 h-6" />
                    <h4 className="font-display font-black text-white">Real-time Reports</h4>
                  </div>
                  <p className="text-white/40 text-sm">
                    Get instant data on punctuality and attendance trends school-wide.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-secondary-container">
                    <Clock className="w-6 h-6" />
                    <h4 className="font-display font-black text-white">Admin Sync</h4>
                  </div>
                  <p className="text-white/40 text-sm">
                    Data is sent directly to the Admin dashboard for immediate action.
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <div className="inline-flex items-center gap-2 text-secondary-container font-display font-black text-sm tracking-widest uppercase">
                  <span className="w-8 h-[2px] bg-secondary-container"></span>
                  Efficiency by Design
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
