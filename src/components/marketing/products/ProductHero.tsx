"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { AnimatePresence, motion } from "framer-motion";

const PHRASES = [
  "Unified ecosystem for smart schools.",
  "Engineered for high-performance and reliability.",
  "Instant deployment. Zero stress setup.",
  "The future of school management is here.",
  "Bridging the gap between data and excellence."
];

export function ProductHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % PHRASES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[75vh] flex items-center justify-center overflow-hidden bg-brand-blue">
      {/* Infrastructure Background with Deep Blue Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/product_hero_bg.webp"
          alt="Digital Infrastructure and Software Ecosystem"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Brand Blue Tint Overlay (High Trust & Professional) */}
        <div className="absolute inset-0 bg-brand-blue/90 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-transparent to-brand-blue/40 z-10" />
      </div>

      {/* Main Content: Perfectly Centered */}
      <div className="relative z-20 w-full max-w-[1600px] mx-auto px-6 md:px-margin flex flex-col items-center justify-center text-center">
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl w-full flex flex-col items-center justify-center space-y-8 md:space-y-12"
        >
          {/* Main Heading (Bigger, Bolder, Centered) */}
          <h1 className="font-display text-[2.7rem] md:text-[5.4rem] text-white leading-[1.05] font-black tracking-tight drop-shadow-2xl">
            Powerful Software for the <span className="text-secondary-container text-shadow-glow">Modern School.</span>
          </h1>

          {/* Rotating Subtitle */}
          <div className="relative flex items-center justify-center min-h-[4rem] sm:min-h-[3rem] w-full max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-white/80 text-sm sm:text-base md:text-[1.3rem] font-medium drop-shadow-lg absolute inset-x-0 mx-auto w-full px-4 text-center"
              >
                {PHRASES[index]}
              </motion.p>
            </AnimatePresence>
          </div>

        </MotionDiv>
      </div>

      {/* Decorative Blur Glows */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-secondary-container/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-brand-blue/50 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
}
