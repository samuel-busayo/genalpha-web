"use client";

import Link from "next/link";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { ArrowLeft, Search, Sparkles } from "lucide-react";

interface CoursesHeroProps {
  totalCourses?: number;
  initialQuery?: string;
}

export function CoursesHero({ totalCourses = 7, initialQuery = "" }: CoursesHeroProps) {
  return (
    <section className="relative overflow-hidden py-14 md:py-20 border-b border-white/10 bg-brand-blue">
      {/* Background Image depicting Course Catalogue */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35 mix-blend-luminosity scale-105 transition-transform duration-1000"
        style={{ backgroundImage: `url('/images/courses_catalogue_hero.jpg')` }}
      />
      {/* Rich Brand Blue Gradients for Premium Contrast & Legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/90 to-brand-blue/75 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-transparent to-brand-blue/60 pointer-events-none" />

      {/* Subtle Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary-container/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-brand-blue/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        {/* Breadcrumb Backlink */}
        <Link
          href="/online-class"
          className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors mb-6 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to Online Class Overview
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Left: Heading & Description */}
          <MotionDiv
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl space-y-3"
          >
            <div className="inline-flex items-center gap-2 bg-secondary-container/15 border border-secondary-container/30 px-3 py-1 rounded-full">
              <Sparkles size={12} className="text-secondary-container" />
              <span className="text-secondary-container text-[11px] font-black uppercase tracking-widest font-label-caps">
                Live Instructor-Led Curriculum
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
              Course <span className="text-secondary-container">Catalogue.</span>
            </h1>

            <p className="text-white/75 text-sm sm:text-base leading-relaxed font-normal">
              Practical, project-based technology courses for kids, teenagers, and adult learners. Learn live with dedicated mentors on your personalized weekly schedule.
            </p>
          </MotionDiv>

          {/* Right: Search Input & Course Count */}
          <MotionDiv
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full lg:w-auto lg:min-w-[380px] flex flex-col gap-3"
          >
            <form
              action="/online-class/courses"
              method="GET"
              className="w-full flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-1.5 shadow-lg focus-within:border-secondary-container transition-all"
            >
              <Search className="w-4 h-4 text-white/60 ml-3 shrink-0" />
              <input
                type="text"
                name="q"
                defaultValue={initialQuery}
                placeholder="Search courses (e.g. Python, Web)..."
                className="flex-1 min-w-0 bg-transparent px-3 py-1.5 text-white placeholder-white/50 text-xs sm:text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2 bg-secondary-container text-brand-blue font-display font-black text-xs uppercase tracking-wider rounded-xl hover:scale-105 active:scale-95 transition-all shrink-0 shadow-sm"
              >
                Search
              </button>
            </form>

            <div className="flex items-center justify-between text-xs text-white/60 px-1">
              <span>{totalCourses} course{totalCourses !== 1 ? "s" : ""} available</span>
              <span className="text-secondary-container font-semibold">1-on-1 & Small Groups</span>
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
