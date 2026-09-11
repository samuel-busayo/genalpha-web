"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Users, ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatDualPrice } from "@/lib/currency";
import type { Course } from "@/types/database";

const CATEGORY_ICONS: Record<string, string> = {
  "Digital Skills & Productivity": "🖥️",
  "Web Development": "🌐",
  "Programming": "💻",
  "Game Development": "🎮",
  "Robotics & IoT": "🤖",
  "Artificial Intelligence": "🧠",
  "UI/UX & Product Design": "📐",
  "Digital Design": "🎨",
  "Digital Business & Entrepreneurship": "💼",
  // Legacy / fallbacks
  Design: "🎨",
  "AI & Creativity": "🧠",
  Creative: "🎬",
  ICT: "🖥️",
  Robotics: "🤖",
};

const DIFFICULTY_COLORS: Record<string, "success" | "warning" | "danger"> = {
  BEGINNER: "success",
  INTERMEDIATE: "warning",
  ADVANCED: "danger",
};

function formatPrice(ngn: number | null, usd: number | null): string {
  return formatDualPrice(ngn, usd);
}

function getPrereqBadge(type?: string, text?: string | null) {
  if (type === "REQUIRED" || (text && text.includes("Required"))) {
    return { emoji: "🔴", label: "Required Prerequisite", color: "text-rose-700 bg-rose-50 border-rose-200" };
  }
  if (type === "RECOMMENDED" || (text && text.includes("Recommended"))) {
    return { emoji: "🟡", label: "Recommended Prereq", color: "text-amber-800 bg-amber-50 border-amber-200" };
  }
  return { emoji: "🟢", label: "No Prior Knowledge", color: "text-emerald-800 bg-emerald-50 border-emerald-200" };
}

interface CourseCardProps {
  course: Course;
  index?: number;
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const icon = CATEGORY_ICONS[course.category ?? ""] ?? "📚";
  const difficultyVariant = DIFFICULTY_COLORS[course.difficulty] ?? "default";
  const isComingSoon = course.status === "COMING_SOON";
  const prereq = getPrereqBadge(course.prerequisite_type, course.prerequisite_text);
  const [imgSrc, setImgSrc] = useState<string | null>(course.thumbnail_url);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className={`group bg-white rounded-2xl border ${
        isComingSoon ? "border-outline-variant/80 hover:border-amber-400/80" : "border-outline-variant hover:border-brand-blue/50"
      } overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col relative`}
    >
      {/* Thumbnail / Header */}
      <div className="h-44 relative overflow-hidden bg-slate-900 flex items-center justify-center">
        {!imgFailed && imgSrc ? (
          <img
            src={imgSrc}
            alt={course.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={() => {
              if (course.category?.includes("Program") || course.slug?.includes("python") || course.slug?.includes("web")) {
                if (imgSrc !== "/images/courses/web-dev.jpg" && imgSrc !== "/images/courses/python.jpg") {
                  setImgSrc(course.slug?.includes("python") ? "/images/courses/python.jpg" : "/images/courses/web-dev.jpg");
                  return;
                }
              }
              if (course.category?.includes("Robotics") || course.slug?.includes("robotics")) {
                if (imgSrc !== "/images/courses/arduino.jpg") {
                  setImgSrc("/images/courses/arduino.jpg");
                  return;
                }
              }
              setImgFailed(true);
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-brand-blue to-slate-900 flex items-center justify-center">
            <span className="text-5xl">{icon}</span>
          </div>
        )}

        {/* Ambient Dark Gradient for Badges & Title Separation */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/40 pointer-events-none" />

        {/* Status / Featured badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {isComingSoon ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400 text-amber-950 shadow-md">
              <Sparkles size={10} />
              Coming Soon
            </span>
          ) : course.is_featured ? (
            <Badge variant="yellow" size="sm">Featured</Badge>
          ) : null}
        </div>

        {/* Difficulty badge */}
        <div className="absolute top-3 right-3 z-10">
          <Badge variant={difficultyVariant} size="sm">
            {course.difficulty.charAt(0) + course.difficulty.slice(1).toLowerCase()}
          </Badge>
        </div>

        {/* Bottom Thumbnail Overlay: Category Icon Pill */}
        <div className="absolute bottom-2.5 left-3 z-10 flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/15 text-[11px] text-white/90">
          <span>{icon}</span>
          <span className="font-semibold">{course.category}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {course.category && (
          <p className="text-[10px] font-black tracking-[0.18em] uppercase text-on-surface-variant mb-1.5 truncate">
            {course.category}
          </p>
        )}
        <h3 className="font-display font-bold text-base md:text-lg text-brand-blue mb-2 leading-snug line-clamp-2 min-h-[2.8rem]">
          {course.name}
        </h3>
        <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed flex-1 mb-4 line-clamp-3">
          {course.short_description}
        </p>

        {/* Prerequisite Pill */}
        <div className="mb-3">
          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-bold border ${prereq.color}`}>
            <span>{prereq.emoji}</span>
            <span>{prereq.label}</span>
          </span>
        </div>

        {/* Meta */}
        <div className="flex items-center flex-wrap gap-x-4 gap-y-1 mb-4 text-xs text-on-surface-variant pt-2 border-t border-outline-variant/60">
          {course.target_age_min && (
            <span className="flex items-center gap-1">
              <Users size={12} className="text-brand-blue" />
              Ages {course.target_age_min}+
            </span>
          )}
          {course.duration_estimate && (
            <span className="flex items-center gap-1">
              <Clock size={12} className="text-brand-blue" />
              {course.duration_estimate}
            </span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-outline-variant mt-auto">
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-on-surface-variant/80">Per Hour</p>
            <p className="font-display font-black text-brand-blue text-xs md:text-sm">
              {formatPrice(course.price_per_hour_ngn, course.price_per_hour_usd)}
            </p>
          </div>

          <Link
            href={`/online-class/courses/${course.slug}`}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              isComingSoon
                ? "bg-slate-100 text-slate-800 border border-slate-300 hover:bg-amber-400 hover:text-amber-950 hover:border-amber-400"
                : "bg-brand-blue text-white hover:bg-brand-blue/90 shadow-sm"
            } group-hover:gap-2`}
          >
            {isComingSoon ? "Preview Syllabus" : "View Course"}
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
