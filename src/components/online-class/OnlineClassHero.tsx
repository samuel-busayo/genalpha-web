"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PHRASES = [
  "Live, instructor-led online classes for kids, teens, and ambitious individuals.",
  "Interactive hands-on training in Web Development, Python, Robotics, AI, Game Development and many more.",
  "Personalized mentor matching with a free KYI (Know Your Instructor) session.",
  "Project-based learning on flexible weekly schedules with verified certificates & badges.",
  "Empowering learners across Nigeria and the diaspora from the comfort of home."
];

export function OnlineClassHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % PHRASES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-brand-blue">
      {/* Live Online Learning Background Layer with Deep Blue Overlay */}
      <div className="absolute inset-0 z-0 bg-brand-blue">
        <Image
          src="/images/online_class_hero.webp"
          alt="GenAlpha Online Class - Live interactive tech learning at home with instructor"
          fill
          sizes="100vw"
          className="object-cover object-center brightness-90 contrast-[1.05]"
          priority
          quality={95}
        />
        {/* Tint & Gradient Overlays matching GenAlpha Ecosystem standard */}
        <div className="absolute inset-0 bg-brand-blue/80 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/50 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/40 via-transparent to-brand-blue/60 z-10" />
      </div>

      {/* Content Layer: Perfectly Centered */}
      <div className="relative z-20 w-full max-w-[1600px] mx-auto px-6 md:px-margin text-center">
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl w-full mx-auto flex flex-col items-center justify-center space-y-6 md:space-y-8 -mt-2 md:-mt-6"
        >
          {/* Main Heading: Scaled to fit exactly in one line */}
          <h1 
            className="font-display text-[1.35rem] sm:text-[2rem] md:text-[2.6rem] lg:text-[3.2rem] xl:text-[3.5rem] text-white leading-[1.1] font-black tracking-tight drop-shadow-2xl whitespace-nowrap"
            style={{ textShadow: '0 4px 25px rgba(0, 0, 0, 0.85), 0 2px 10px rgba(0, 33, 71, 0.9)' }}
          >
            Learn Real Tech Skills. <span className="text-secondary-container text-shadow-glow">Online.</span>
          </h1>

          {/* Rotating Subtitle incorporating Live Instructor-Led Classes */}
          <div className="relative flex items-center justify-center min-h-[3.5rem] sm:min-h-[2.5rem] w-full max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-white/90 text-sm sm:text-base md:text-[1.2rem] leading-relaxed font-medium drop-shadow-lg absolute inset-x-0 mx-auto w-full px-4 text-center"
              >
                {PHRASES[index]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-1 justify-center items-center w-full sm:w-auto">
            <Link
              href="/online-class/courses"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 md:px-9 py-3.5 md:py-4 bg-secondary-container text-brand-blue font-display font-black rounded-2xl text-xs sm:text-sm md:text-base hover:scale-105 active:scale-95 transition-all duration-200 shadow-xl shadow-secondary-container/20 uppercase tracking-wider"
            >
              Explore Courses
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/online-class/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 md:px-9 py-3.5 md:py-4 bg-white/10 backdrop-blur-md text-white font-display font-black rounded-2xl text-xs sm:text-sm md:text-base border border-white/20 hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-200 uppercase tracking-wider"
            >
              Register for Class
            </Link>
          </div>

          {/* Live Highlights / Metrics Ticker */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-10 pt-4 border-t border-white/10 w-full max-w-2xl mx-auto">
            {[
              { value: "100%", label: "Live & Hands-On" },
              { value: "1 : 1", label: "Mentor Matching" },
              { value: "KYI", label: "Meet Tutor First" },
              { value: "Cert.", label: "Verified & Badged" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display font-black text-lg md:text-xl text-secondary-container drop-shadow-sm">{stat.value}</p>
                <p className="text-white/70 text-[10px] sm:text-xs font-medium tracking-wide uppercase mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </MotionDiv>
      </div>

      {/* Decorative Blur Glows */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-secondary-container/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-brand-blue/50 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
}
