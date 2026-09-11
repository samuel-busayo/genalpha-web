"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Video, Award, Code2, ArrowRight, ShieldCheck } from "lucide-react";

export function OnlineClassAwarenessModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Only display if user hasn't dismissed it during this session
    const isDismissed = sessionStorage.getItem("genalpha_online_class_popup_dismissed");
    if (!isDismissed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 3000); // 3-second delay so user experiences the homepage first
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    sessionStorage.setItem("genalpha_online_class_popup_dismissed", "true");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            className="fixed inset-0 bg-brand-blue/70 backdrop-blur-md transition-opacity"
          />

          {/* Centered Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-[580px] bg-brand-blue text-white rounded-[2rem] p-6 sm:p-9 border border-white/15 shadow-2xl shadow-black/60 overflow-hidden text-center z-10 my-auto"
          >
            {/* Ambient Radial Lighting */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-secondary-container/15 rounded-full blur-[90px] pointer-events-none" />
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-80 h-80 bg-brand-yellow/10 rounded-full blur-[90px] pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={handleDismiss}
              aria-label="Close modal"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-all z-20 cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Centered Header Pill */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-secondary-container/15 border border-secondary-container/30 text-secondary-container text-[10px] font-black uppercase tracking-widest mb-4">
              <Sparkles size={11} className="text-secondary-container" />
              <span>Now Enrolling · GenAlpha Online Class</span>
            </div>

            {/* Headline */}
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white leading-tight mb-3">
              Live Tech Learning for Kids & Teens
            </h2>

            {/* Narrative Subtitle */}
            <p className="text-white/75 text-xs sm:text-sm leading-relaxed max-w-[460px] mx-auto mb-6">
              Give your child an unfair advantage with live, interactive 1-on-1 and small group mentorship in Coding, Robotics, AI, and Digital Literacy.
            </p>

            {/* 3 Centered Value Props Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-6 text-left">
              <div className="p-3 rounded-xl bg-white/[0.06] border border-white/10 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-lg bg-secondary-container/20 text-secondary-container flex items-center justify-center">
                    <Video size={13} />
                  </div>
                  <span className="text-xs font-bold text-white">Free KYI Session</span>
                </div>
                <p className="text-[11px] text-white/60 leading-tight">
                  Meet the mentor in a 20-min test-drive with zero obligation.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.06] border border-white/10 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-lg bg-secondary-container/20 text-secondary-container flex items-center justify-center">
                    <Code2 size={13} />
                  </div>
                  <span className="text-xs font-bold text-white">Practical Code</span>
                </div>
                <p className="text-[11px] text-white/60 leading-tight">
                  Build functional web apps, robots, games, and real-world tools.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.06] border border-white/10 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-lg bg-secondary-container/20 text-secondary-container flex items-center justify-center">
                    <Award size={13} />
                  </div>
                  <span className="text-xs font-bold text-white">Verified Cert</span>
                </div>
                <p className="text-[11px] text-white/60 leading-tight">
                  Permanent credential ID verifiable worldwide by schools.
                </p>
              </div>
            </div>

            {/* Tuition Rate Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] text-white/90 mb-6">
              <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
              <span>
                Affordable live tuition from <strong className="text-secondary-container">₦3,500 / $2.64/hr</strong>
              </span>
            </div>

            {/* Centered CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
              <Link
                href="/online-class"
                onClick={handleDismiss}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-secondary-container text-brand-blue font-display font-black rounded-2xl text-xs sm:text-sm hover:scale-105 active:scale-95 transition-all shadow-lg hover:shadow-secondary-container/20"
              >
                <span>Explore Online Courses</span>
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/online-class/register"
                onClick={handleDismiss}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-display font-bold text-xs sm:text-sm border border-white/20 transition-all"
              >
                <span>Book Free KYI Test-Drive</span>
              </Link>
            </div>

            {/* Subtle dismiss link */}
            <button
              onClick={handleDismiss}
              className="text-[11px] text-white/50 hover:text-white/80 transition-colors cursor-pointer"
            >
              Continue browsing school solutions
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
