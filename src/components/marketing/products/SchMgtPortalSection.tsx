"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { ChevronDown, ShieldCheck, Zap, Database, Globe } from "lucide-react";

const SPECS = [
  { 
    label: "Security", 
    desc: "Bank-grade SSL encryption and secure role-based access control.",
    icon: ShieldCheck
  },
  { 
    label: "Performance", 
    desc: "Optimized for speed. Loads in under 2 seconds even on slow 3G networks.",
    icon: Zap
  },
  { 
    label: "Reliability", 
    desc: "99.9% uptime with daily automated cloud backups and disaster recovery.",
    icon: Database
  },
  { 
    label: "Accessibility", 
    desc: "Cloud-native architecture accessible from any device, anywhere in the world.",
    icon: Globe
  }
];

export function SchMgtPortalSection() {
  const [showSpecs, setShowSpecs] = useState(false);

  return (
    <section id="schmgtportal" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 xl:gap-32 items-stretch">
          
          {/* Left Side: Large Mockup */}
          <MotionDiv
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/3] lg:aspect-auto lg:h-full rounded-[3rem] overflow-hidden shadow-2xl border border-black/5"
          >
            <Image
              src="/images/laptop_screen.webp"
              alt="SchMgtPortal Dashboard Mockup"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Get Started Button */}
            <Link 
              href="https://schmgtportal.com/register" 
              target="_blank" 
              rel="noopener noreferrer"
              className="absolute top-8 left-8 z-20 group/cta"
            >
              <button className="bg-secondary-container text-brand-blue px-8 py-4 rounded-2xl font-display font-black shadow-xl hover:scale-105 hover:bg-brand-blue hover:text-white transition-all duration-300 uppercase tracking-widest text-sm flex items-center gap-3">
                Get Started
                <Zap className="w-4 h-4 fill-current group-hover/cta:animate-pulse" />
              </button>
            </Link>
          </MotionDiv>

          {/* Right Side: Features & Content */}
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="font-display text-xs font-black text-brand-blue/40 uppercase tracking-[0.4em]">
                Flagship Product
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-black text-brand-blue tracking-tight leading-tight">
                SchMgtPortal – Your Instant School Dashboard.
              </h2>
              <p className="text-on-background/60 text-lg font-medium leading-relaxed">
                Why wait for days? Get your school’s personalized domain and portal set up in under 60 seconds. No coding, no stress.
              </p>
            </div>

            {/* Superpowers List */}
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Full Admin Control", desc: "Manage students, staff, and finances from one master account." },
                { title: "Smart Result Management", desc: "Automated grading, positions, and weightings calculations." },
                { title: "Digital Report Sheets", desc: "Generate professional termly reports with a single click." },
                { title: "Parent/Student Access", desc: "Secure results checking and progress tracking from home." }
              ].map((feature, i) => (
                <li key={i} className="space-y-2 p-6 rounded-2xl bg-[#F8F9FA] hover:bg-secondary-container/10 transition-colors group">
                  <h4 className="font-display font-black text-brand-blue group-hover:text-brand-blue transition-colors">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-on-background/60 leading-relaxed">
                    {feature.desc}
                  </p>
                </li>
              ))}
            </ul>

            {/* Technical Specs Toggle (The Engineer's Edge) */}
            <div className="pt-4 border-t border-black/5">
              <button 
                onClick={() => setShowSpecs(!showSpecs)}
                className="flex items-center gap-3 font-display font-black text-brand-blue/60 hover:text-brand-blue transition-colors group"
              >
                <div className={`p-2 rounded-lg bg-black/5 group-hover:bg-brand-blue group-hover:text-white transition-all ${showSpecs ? 'rotate-180 bg-brand-blue text-white' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
                <span>TECHNICAL SPECIFICATIONS & ARCHITECTURE</span>
              </button>

              <AnimatePresence>
                {showSpecs && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
                      {SPECS.map((spec, i) => (
                        <div key={i} className="flex gap-4 items-start">
                          <div className="p-2 rounded-xl bg-brand-blue/5 text-brand-blue shrink-0">
                            <spec.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-display text-sm font-black text-brand-blue">{spec.label}</p>
                            <p className="text-xs text-on-background/60 leading-relaxed mt-1">{spec.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
