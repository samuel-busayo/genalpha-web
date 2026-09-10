"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";

export function OnlineClassHero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-brand-blue">
      {/* Decorative background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-container/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-container/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-secondary-container/15 border border-secondary-container/25 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
            <span className="text-secondary-container text-[11px] font-black tracking-[0.2em] uppercase">Live Instructor-Led Classes</span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white leading-[1.05] tracking-tight mb-6">
            Learn Real Tech Skills.{" "}
            <span className="text-secondary-container">Live.</span>
          </h1>

          <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-xl">
            GenAlpha Online Class connects learners with expert instructors for hands-on, live technology education. Web development, Python, robotics, AI, design, and more.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mb-8">
            {[
              { value: "7+", label: "Courses" },
              { value: "Live", label: "Instructor-Led" },
              { value: "2×", label: "Per Week" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display font-black text-2xl text-secondary-container">{stat.value}</p>
                <p className="text-white/60 text-xs font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/online-class/courses"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary-container text-brand-blue font-display font-black rounded-full text-sm hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
            >
              Explore Classes
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/online-class/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-display font-black rounded-full text-sm border border-white/20 hover:bg-white/20 transition-all duration-200"
            >
              Register for a Class
            </Link>
          </div>
        </motion.div>

        {/* Right: Visual card stack */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="hidden lg:flex justify-center items-center relative"
        >
          {/* Main card */}
          <div className="relative w-full max-w-sm">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-secondary-container flex items-center justify-center">
                  <span className="text-xl">💻</span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Frontend Web Development</p>
                  <p className="text-white/60 text-xs">Beginner · Ages 12+</p>
                </div>
              </div>

              {/* Progress visual */}
              <div className="space-y-3 mb-5">
                {[
                  { label: "Module 1: HTML Foundations", done: true },
                  { label: "Module 2: CSS & Design", done: true },
                  { label: "Module 3: JavaScript", done: false },
                ].map((m) => (
                  <div key={m.label} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${m.done ? "bg-secondary-container text-brand-blue" : "border-2 border-white/30"}`}>
                      {m.done && <span className="text-[10px] font-black">✓</span>}
                    </div>
                    <p className={`text-xs ${m.done ? "text-white" : "text-white/50"}`}>{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white/5 rounded-xl p-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-secondary-container/20 flex items-center justify-center">
                  <Play size={14} className="text-secondary-container ml-0.5" />
                </div>
                <div className="flex-1">
                  <p className="text-white text-xs font-semibold">Next Class</p>
                  <p className="text-white/60 text-[11px]">Saturday · 10:00 AM</p>
                </div>
                <span className="text-[10px] font-black text-secondary-container bg-secondary-container/10 px-2 py-0.5 rounded-full">LIVE</span>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-3"
            >
              <p className="text-2xl">🏆</p>
              <p className="text-brand-blue text-[10px] font-black mt-1 whitespace-nowrap">Badge Earned!</p>
            </motion.div>

            {/* Floating instructor card */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-secondary-container font-black text-sm">S</div>
              <div>
                <p className="text-brand-blue text-[10px] font-black">Samuel A.</p>
                <p className="text-on-surface-variant text-[9px]">Your Instructor</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 30C1200 70 900 10 720 40C540 70 240 10 0 30L0 80Z" fill="#fcfcfc"/>
        </svg>
      </div>
    </section>
  );
}
