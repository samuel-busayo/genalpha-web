"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { AnimatePresence, motion } from "framer-motion";

const PHRASES = [
  "We build intelligent digital tools for smart schools.",
  "Powering the future of education through innovation.",
  "GenAlpha is an officially registered company in Nigeria.",
  "Making school management effortless and digital.",
  "Redefining how schools operate, teach, and grow.",
  "Bridging the gap between pedagogy and technology."
];

export function AboutHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % PHRASES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[75vh] flex items-center justify-center overflow-hidden">
      {/* Authentic Lagos EdTech Office Background with Deep Blue Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/about-lagos-office.webp"
          alt="GenAlpha EdTech Lagos Office - STEM, Robotics, and Software Teams"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Brand Blue Tint Overlay (High Trust & Professional) */}
        <div className="absolute inset-0 bg-brand-blue/85 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-transparent to-brand-blue/30 z-10" />
      </div>

      {/* Main Content: Perfectly Centered */}
      <div className="relative z-20 w-full max-w-[1600px] mx-auto px-6 md:px-margin flex flex-col items-center justify-center text-center">
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl w-full flex flex-col items-center justify-center space-y-6 md:space-y-10"
        >
          {/* Main Heading (-10% size) */}
          <h1 className="font-display text-[2.7rem] md:text-[5.4rem] text-white leading-[1.05] font-black tracking-tight drop-shadow-2xl">
            About <span className="text-secondary-container">GenAlpha</span>
          </h1>

          {/* Rotating Subtitle (-10% size) */}
          <div className="relative flex items-center justify-center min-h-[4rem] sm:min-h-[3rem] w-full max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-white/90 text-sm sm:text-base md:text-[1.3rem] leading-relaxed font-medium drop-shadow-lg absolute inset-x-0 mx-auto w-full px-4 text-center"
              >
                {PHRASES[index]}
              </motion.p>
            </AnimatePresence>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
