"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const ROTATING_PHRASES = [
  "the Skills of the Future",
  "STEM, Robotics & Digital Innovation",
  "How to Build with Technology",
  "Real-World Tech Skills That Matter",
  "to Think, Create, and Innovate"
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 3000); // 3 seconds duration as requested
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0 bg-brand-blue">
        <Image
          src="/images/genalpha_herosection.webp"
          alt="Futuristic African classroom with digital interfaces"
          fill
          sizes="100vw"
          className="object-cover object-top opacity-95 brightness-[0.88] contrast-[1.05]"
          priority
          quality={100}
        />
        {/* Tint & Gradient Overlays for Balanced Brightness & High Text Contrast */}
        <div className="absolute inset-0 bg-brand-blue/25 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/40 via-transparent to-brand-blue/20 z-10" />
      </div>

      {/* Content Layer */}
      <div className="relative z-20 max-w-[1600px] mx-auto px-6 md:px-margin text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 md:space-y-12 -mt-10 md:-mt-20"
        >
          {/* Dynamic Creative Headline */}
          <div className="space-y-6">
            <h1 
              className="font-display text-2xl sm:text-4xl md:text-[3.2rem] text-white leading-[1.1] tracking-tight font-black"
              style={{ textShadow: '0 4px 25px rgba(0, 0, 0, 0.85), 0 2px 10px rgba(0, 33, 71, 0.9)' }}
            >
              <span className="block mb-1">Where Nigerian Students Learn</span>
              <div className="min-h-[3rem] sm:min-h-[2.5rem] md:min-h-[1.5rem] relative flex justify-center items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_PHRASES[index]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="absolute inset-x-0 mx-auto text-secondary-container px-4 md:px-0 text-lg sm:text-3xl md:text-[3.2rem] leading-tight font-black w-full max-w-4xl text-center"
                    style={{ 
                      textShadow: '0 4px 20px rgba(0, 0, 0, 0.6), 0 0 30px rgba(255, 215, 0, 0.3)',
                    }}
                  >
                    {ROTATING_PHRASES[index]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-base md:text-xl text-white/90 max-w-4xl mx-auto drop-shadow-md leading-relaxed font-medium px-4 md:px-0"
            >
              We deliver hands-on ICT training, robotics education, and future-ready tech programs 
              while supporting schools with smart digital tools for modern learning.
            </motion.p>
          </div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center px-4 md:px-0"
          >
            <Link href="/contact" className="w-full sm:w-auto">
              <button className="w-full px-6 md:px-10 py-3.5 md:py-4 bg-secondary-container text-brand-blue font-display text-base md:text-xl rounded-2xl transition-all hover:scale-105 shadow-2xl hover:shadow-secondary-container/30 border-2 border-secondary-container/50 font-black uppercase tracking-widest">
                Request a Demo
              </button>
            </Link>
            <Link href="/products" className="w-full sm:w-auto">
              <button className="w-full px-6 md:px-10 py-3.5 md:py-4 bg-white/5 backdrop-blur-xl border-2 border-white/20 text-white font-display text-base md:text-xl rounded-2xl transition-all hover:bg-white/15 hover:scale-105 font-black uppercase tracking-widest">
                Explore Solutions
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
