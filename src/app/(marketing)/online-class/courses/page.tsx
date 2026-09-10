import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { CourseCard } from "@/components/online-class/CourseCard";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import Link from "next/link";
import type { Course } from "@/types/database";

export const metadata: Metadata = {
  title: "Courses | GenAlpha Online Class",
  description: "Browse all GenAlpha Online Class courses — Web Development, Python, Robotics, AI, Design, Video Editing and more. Live instructor-led technology learning.",
  alternates: { canonical: "/online-class/courses" },
};

const CATEGORIES = ["All", "Programming", "Robotics", "Design", "AI & Creativity", "Creative", "ICT"];
const DIFFICULTIES = ["All", "BEGINNER", "INTERMEDIATE", "ADVANCED"];

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; difficulty?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("courses")
    .select(`*, course_requirements(*), course_outcomes(*), course_modules(*, course_lessons(*))`)
    .eq("status", "PUBLISHED")
    .order("sort_order", { ascending: true });

  if (params.category && params.category !== "All") {
    query = query.eq("category", params.category);
  }
  if (params.difficulty && params.difficulty !== "All") {
    query = query.eq("difficulty", params.difficulty as "BEGINNER" | "INTERMEDIATE" | "ADVANCED");
  }

  const { data: courses } = await query;
  const allCourses: Course[] = courses ?? [];

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-brand-blue py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative">
          <Link href="/online-class" className="inline-flex items-center gap-1.5 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            ← Online Class
          </Link>
          <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-3">Course Catalogue</h1>
          <p className="text-white/70 text-lg">{allCourses.length} course{allCourses.length !== 1 ? "s" : ""} available</p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-10">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={`/online-class/courses?category=${cat}&difficulty=${params.difficulty ?? "All"}`}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                  (params.category ?? "All") === cat
                    ? "bg-brand-blue text-white border-brand-blue"
                    : "bg-white text-on-surface-variant border-outline-variant hover:border-brand-blue hover:text-brand-blue"
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
          <div className="flex gap-2 ml-auto">
            {DIFFICULTIES.map((diff) => (
              <Link
                key={diff}
                href={`/online-class/courses?category=${params.category ?? "All"}&difficulty=${diff}`}
                className={`px-3 py-2 rounded-full text-xs font-bold transition-all border ${
                  (params.difficulty ?? "All") === diff
                    ? "bg-secondary-container text-brand-blue border-secondary-container"
                    : "bg-white text-on-surface-variant border-outline-variant hover:border-brand-blue"
                }`}
              >
                {diff === "All" ? "All Levels" : diff.charAt(0) + diff.slice(1).toLowerCase()}
              </Link>
            ))}
          </div>
        </div>

        {/* Course grid */}
        {allCourses.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">📚</p>
            <h2 className="font-display font-bold text-xl text-brand-blue mb-2">No courses found</h2>
            <p className="text-on-surface-variant">Try a different filter combination.</p>
            <Link href="/online-class/courses" className="inline-block mt-4 text-brand-blue font-semibold hover:underline text-sm">
              Clear filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allCourses.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center bg-brand-blue rounded-3xl p-10">
          <h2 className="font-display font-black text-3xl text-white mb-3">Don&apos;t see what you need?</h2>
          <p className="text-white/70 mb-6">Contact us — we&apos;re always expanding our course catalogue.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-secondary-container text-brand-blue font-display font-black rounded-full text-sm hover:scale-105 transition-all shadow-lg">
            Contact Us →
          </Link>
        </div>
      </div>
    </div>
  );
}
