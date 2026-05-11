"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { Cpu, Code, MonitorCheck, ChevronRight, ChevronDown } from "lucide-react";

const OFFERINGS = [
  {
    id: "01",
    title: "STEM & Robotics Training",
    heading: "Building the Problem-Solvers of Tomorrow.",
    mission: "We move students from consuming technology to creating it.",
    features: [
      { label: "Robotics", desc: "Designing and building physical, moving machines." },
      { label: "Arduino & Hardware", desc: "Understanding the 'brains' behind electronics." },
      { label: "Practical STEM", desc: "Using Science and Engineering to solve real-world tasks." }
    ],
    visual: "/images/01.webp",
    icon: Cpu
  },
  {
    id: "02",
    title: "ICT & Digital Skills",
    heading: "Mastering the Language of the Future.",
    mission: "Giving students and teachers the confidence to lead in a digital economy.",
    features: [
      { label: "Coding", desc: "Writing software, building websites, and creating games." },
      { label: "Digital Literacy", desc: "Mastering essential computer and internet safety skills." },
      { label: "Creative Tech", desc: "Using design and logic to build innovative digital assets." }
    ],
    visual: "/images/ict-classroom.webp",
    icon: Code
  },
  {
    id: "03",
    title: "EdTech Solutions (Software)",
    heading: "Smart Systems for Modern Institutions.",
    mission: "Removing administrative stress so educators can focus on teaching.",
    features: [
      { label: "SchMgtPortal", desc: "An instant, personalized dashboard for your entire school." },
      { label: "Hybrid CBT", desc: "Exam software that works perfectly without internet." },
      { label: "Smart Tracking", desc: "Tools for attendance, fees, and instant report sheet printing." }
    ],
    visual: "/images/schmgt-mockup.webp",
    icon: MonitorCheck
  }
];

export function WhatWeDo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextTab = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % OFFERINGS.length);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoPlaying) {
      interval = setInterval(nextTab, 7000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextTab]);

  const handleTabClick = (index: number) => {
    setActiveIndex(index);
    setIsAutoPlaying(false); // Stop autoplay on user interaction
  };

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden border-b border-black/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
        
        {/* Section Title (Centered, Reduced Size, Reduced Margins) */}
        <div className="mb-10 md:mb-14 text-center">
          <h2 className="font-display text-[10px] md:text-xs font-black text-brand-blue/60 uppercase tracking-[0.4em] mb-2">
            Our Ecosystem
          </h2>
          <h3 className="font-display text-3xl md:text-4xl font-black text-brand-blue tracking-tight">
            What We <span className="text-secondary-container">Do</span>
          </h3>
        </div>

        {/* Desktop Layout (Two-Pane) */}
        <div className="hidden lg:flex flex-row gap-20 items-start min-h-[600px]">
          
          {/* Left Pane: Interactive Navigation */}
          <div className="w-1/3 flex flex-col space-y-4">
            {OFFERINGS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleTabClick(idx)}
                className={`relative group flex items-center p-8 rounded-[2rem] transition-all duration-500 text-left ${
                  activeIndex === idx 
                    ? "bg-secondary-container shadow-2xl shadow-secondary-container/20 translate-x-4" 
                    : "bg-[#F8F9FA] hover:bg-[#F1F3F5]"
                }`}
              >
                <span className={`font-display text-lg mr-6 font-black transition-colors duration-500 ${
                  activeIndex === idx ? "text-brand-blue" : "text-brand-blue/20"
                }`}>
                  {item.id}
                </span>
                <div className="flex flex-col">
                  <span className={`font-display text-base font-black tracking-tight transition-colors duration-500 ${
                    activeIndex === idx ? "text-brand-blue" : "text-brand-blue/60 group-hover:text-brand-blue"
                  }`}>
                    {item.title}
                  </span>
                </div>
                {activeIndex === idx && (
                  <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute right-8"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <ChevronRight className="w-6 h-6 text-brand-blue" />
                  </motion.div>
                )}
              </button>
            ))}
          </div>

          {/* Right Pane: Dynamic Stage */}
          <div className="w-2/3 relative bg-[#F8F9FA] rounded-[3rem] p-12 md:p-16 min-h-[600px] flex flex-col overflow-hidden">
             <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col h-full"
                >
                  <div className="flex flex-col lg:flex-row gap-12 items-start h-full">
                    
                    {/* Content Area */}
                    <div className="w-full lg:w-1/2 space-y-8">
                      
                      <div className="space-y-4">
                        <h4 className="font-display text-3xl font-black text-brand-blue leading-tight">
                          {OFFERINGS[activeIndex].heading}
                        </h4>
                        <p className="text-on-background/60 text-lg font-medium italic">
                          "{OFFERINGS[activeIndex].mission}"
                        </p>
                      </div>

                      <div className="space-y-6 pt-4 border-t border-black/5">
                        <p className="font-display text-xs font-black text-brand-blue/40 uppercase tracking-widest">
                          Key Focus Areas
                        </p>
                        <ul className="space-y-6">
                          {OFFERINGS[activeIndex].features.map((f) => (
                            <li key={f.label} className="group/item flex flex-col">
                              <span className="font-display text-sm font-black text-brand-blue group-hover/item:text-secondary-container transition-colors">
                                {f.label}
                              </span>
                              <span className="text-sm text-on-background/60 mt-1">
                                {f.desc}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Visual Area */}
                    <div className="w-full lg:w-1/2 relative h-full min-h-[400px] rounded-[2rem] overflow-hidden shadow-2xl">
                      <Image 
                        src={OFFERINGS[activeIndex].visual}
                        alt={OFFERINGS[activeIndex].title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, (max-width: 1600px) 40vw, 600px"
                      />
                      <div className="absolute inset-0 bg-brand-blue/10 mix-blend-multiply" />
                    </div>
                  </div>
                </motion.div>
             </AnimatePresence>
          </div>
        </div>

        {/* Mobile Layout (Accordion) */}
        <div className="lg:hidden flex flex-col space-y-4">
          {OFFERINGS.map((item, idx) => (
            <div key={item.id} className="flex flex-col bg-[#F8F9FA] rounded-[2rem] overflow-hidden">
              <button 
                onClick={() => handleTabClick(idx)}
                className={`flex items-center justify-between p-6 w-full text-left transition-colors ${
                  activeIndex === idx ? "bg-secondary-container text-brand-blue" : "text-brand-blue/60"
                }`}
              >
                <div className="flex items-center">
                  <span className="font-display text-lg mr-4 font-black">{item.id}</span>
                  <span className="font-display font-black tracking-tight">{item.title}</span>
                </div>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${activeIndex === idx ? "rotate-180" : ""}`} />
              </button>
              
              <AnimatePresence>
                {activeIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 space-y-8 border-t border-black/5">
                      <div className="space-y-4">
                        <h4 className="font-display text-2xl font-black text-brand-blue leading-tight">
                          {item.heading}
                        </h4>
                        <p className="text-on-background/60 text-base font-medium italic italic">
                          "{item.mission}"
                        </p>
                      </div>
                      
                      <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg">
                        <Image src={item.visual} alt={item.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 800px" />
                      </div>

                      <div className="space-y-4">
                        <p className="font-display text-[10px] font-black text-brand-blue/40 uppercase tracking-widest">
                          Key Focus Areas
                        </p>
                        <ul className="space-y-4">
                          {item.features.map((f) => (
                            <li key={f.label} className="flex flex-col">
                              <span className="font-display text-xs font-black text-brand-blue">
                                {f.label}
                              </span>
                              <span className="text-xs text-on-background/60 mt-1">
                                {f.desc}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Job Ready Statement Footer */}
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 md:mt-32 pt-12 border-t border-black/5 text-center max-w-3xl mx-auto"
        >
          <p className="text-lg md:text-xl font-medium text-on-background/60 leading-relaxed">
            "Each of these offerings is carefully designed to integrate into your school's existing operations. We don't just add technology; <span className="text-brand-blue font-bold">we add value.</span>"
          </p>
        </MotionDiv>

      </div>
    </section>
  );
}
