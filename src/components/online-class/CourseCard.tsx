"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Users, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Course } from "@/types/database";

const CATEGORY_ICONS: Record<string, string> = {
  Programming: "💻",
  Robotics: "🤖",
  Design: "🎨",
  "AI & Creativity": "🧠",
  Creative: "🎬",
  ICT: "🖥️",
};

const DIFFICULTY_COLORS: Record<string, "success" | "warning" | "danger"> = {
  BEGINNER: "success",
  INTERMEDIATE: "warning",
  ADVANCED: "danger",
};

function formatPrice(ngn: number | null, usd: number | null): string {
  if (ngn && usd) return `₦${ngn.toLocaleString()} / $${usd}/hr`;
  if (ngn) return `₦${ngn.toLocaleString()}/hr`;
  if (usd) return `$${usd}/hr`;
  return "Contact for pricing";
}

interface CourseCardProps {
  course: Course;
  index?: number;
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const icon = CATEGORY_ICONS[course.category ?? ""] ?? "📚";
  const difficultyVariant = DIFFICULTY_COLORS[course.difficulty] ?? "default";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white rounded-2xl border border-outline-variant overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      {/* Thumbnail / Header */}
      <div className="h-44 bg-gradient-to-br from-brand-blue to-brand-blue/80 relative overflow-hidden flex items-center justify-center">
        <span className="text-7xl opacity-20 absolute group-hover:scale-110 transition-transform duration-500">
          {icon}
        </span>
        <span className="text-5xl relative z-10">{icon}</span>

        {/* Featured badge */}
        {course.is_featured && (
          <div className="absolute top-3 left-3">
            <Badge variant="yellow" size="sm">Featured</Badge>
          </div>
        )}

        {/* Difficulty */}
        <div className="absolute top-3 right-3">
          <Badge variant={difficultyVariant} size="sm">
            {course.difficulty.charAt(0) + course.difficulty.slice(1).toLowerCase()}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {course.category && (
          <p className="text-[10px] font-black tracking-[0.2em] uppercase text-on-surface-variant mb-2">
            {course.category}
          </p>
        )}
        <h3 className="font-display font-bold text-lg text-brand-blue mb-2 leading-snug">
          {course.name}
        </h3>
        <p className="text-on-surface-variant text-sm leading-relaxed flex-1 mb-4">
          {course.short_description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-4 text-xs text-on-surface-variant">
          {course.target_age_min && (
            <span className="flex items-center gap-1">
              <Users size={12} />
              Ages {course.target_age_min}+
            </span>
          )}
          {course.sessions_per_week && (
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {course.sessions_per_week}× per week
            </span>
          )}
          {course.duration_estimate && (
            <span>{course.duration_estimate}</span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-outline-variant">
          <div>
            <p className="text-xs text-on-surface-variant">From</p>
            <p className="font-display font-black text-brand-blue text-sm">
              {formatPrice(course.price_per_hour_ngn, course.price_per_hour_usd)}
            </p>
          </div>
          <Link
            href={`/online-class/courses/${course.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-blue text-white text-xs font-bold hover:bg-brand-blue/90 transition-colors group-hover:gap-2.5"
          >
            View Course
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
