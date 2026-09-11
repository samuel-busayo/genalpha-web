import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { CourseCard } from "@/components/online-class/CourseCard";
import Link from "next/link";
import type { Course } from "@/types/database";
import { CoursesHero } from "@/components/online-class/CoursesHero";
import { OFFICIAL_CATEGORIES, COURSES_CATALOGUE } from "@/lib/courses-data";

export const metadata: Metadata = {
  title: "Courses | GenAlpha Online Class",
  description: "Browse all 26 GenAlpha Online Class courses across 9 skill categories — Web Development, Python, Robotics, AI, Game Dev, Design, Business and more. Live 1-on-1 and small group technology learning.",
  alternates: { canonical: "/online-class/courses" },
};

const DIFFICULTIES = ["All", "BEGINNER", "INTERMEDIATE", "ADVANCED"];
const STATUS_OPTIONS = [
  { value: "All", label: "All Courses" },
  { value: "AVAILABLE", label: "Available Now" },
  { value: "COMING_SOON", label: "Coming Soon" },
];

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; difficulty?: string; status?: string; q?: string }>;
}) {
  const params = await searchParams;
  const currentCategory = params.category ?? "All";
  const currentDifficulty = params.difficulty ?? "All";
  const currentStatus = params.status ?? "All";
  const query = (params.q ?? "").trim().toLowerCase();

  // Load from Supabase if available, otherwise use complete static catalogue
  let fetchedCourses: Course[] = [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("courses")
      .select(`*, course_requirements(*), course_outcomes(*), course_modules(*, course_lessons(*))`)
      .order("sort_order", { ascending: true });

    if (data && data.length >= 26) {
      fetchedCourses = data as Course[];
    }
  } catch {
    // Graceful fallback to static catalogue
  }

  // Use complete static catalogue if DB returned fewer courses or had error
  const rawList: Course[] = fetchedCourses.length >= 26 ? fetchedCourses : (COURSES_CATALOGUE as unknown as Course[]);

  // Apply filters
  const filteredCourses = rawList.filter((course) => {
    // Category filter
    if (currentCategory !== "All" && course.category !== currentCategory) {
      return false;
    }

    // Difficulty filter
    if (currentDifficulty !== "All" && course.difficulty !== currentDifficulty) {
      return false;
    }

    // Status filter
    if (currentStatus === "AVAILABLE" && course.status !== "PUBLISHED") {
      return false;
    }
    if (currentStatus === "COMING_SOON" && course.status !== "COMING_SOON") {
      return false;
    }

    // Search query filter
    if (query) {
      const titleMatch = course.name.toLowerCase().includes(query);
      const descMatch = (course.short_description ?? "").toLowerCase().includes(query);
      const catMatch = (course.category ?? "").toLowerCase().includes(query);
      if (!titleMatch && !descMatch && !catMatch) {
        return false;
      }
    }

    return true;
  });

  const availableCount = rawList.filter((c) => c.status === "PUBLISHED").length;
  const comingSoonCount = rawList.filter((c) => c.status === "COMING_SOON").length;

  return (
    <div className="bg-background min-h-screen pb-16">
      {/* Straightforward Ecosystem Header */}
      <CoursesHero totalCourses={filteredCourses.length} initialQuery={params.q ?? ""} />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-8">
        {/* Availability & Level Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-outline-variant/60">
          {/* Availability Filter */}
          <div className="flex items-center gap-1.5 p-1 bg-surface-container-low rounded-xl border border-outline-variant/60 w-fit">
            {STATUS_OPTIONS.map((st) => {
              const isActive = currentStatus === st.value;
              const count = st.value === "All" ? rawList.length : st.value === "AVAILABLE" ? availableCount : comingSoonCount;
              return (
                <Link
                  key={st.value}
                  href={`/online-class/courses?category=${currentCategory}&difficulty=${currentDifficulty}&status=${st.value}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    isActive
                      ? "bg-brand-blue text-white shadow-sm"
                      : "text-on-surface-variant hover:text-brand-blue"
                  }`}
                >
                  <span>{st.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                    isActive ? "bg-white/20 text-white" : "bg-surface-container text-on-surface-variant"
                  }`}>
                    {count}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Difficulty / Level Filter */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-semibold text-on-surface-variant mr-1">Level:</span>
            {DIFFICULTIES.map((diff) => {
              const isActive = currentDifficulty === diff;
              return (
                <Link
                  key={diff}
                  href={`/online-class/courses?category=${currentCategory}&difficulty=${diff}&status=${currentStatus}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                    isActive
                      ? "bg-brand-blue text-white border-brand-blue shadow-sm"
                      : "bg-white text-on-surface-variant border-outline-variant/80 hover:border-brand-blue hover:text-brand-blue"
                  }`}
                >
                  {diff === "All" ? "All Levels" : diff.charAt(0) + diff.slice(1).toLowerCase()}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Categories Bar */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-black uppercase tracking-[0.18em] text-on-surface-variant">
              Skill Categories ({OFFICIAL_CATEGORIES.length - 1})
            </h2>
            {(currentCategory !== "All" || currentDifficulty !== "All" || currentStatus !== "All" || query) && (
              <Link
                href="/online-class/courses"
                className="text-xs text-brand-blue font-bold hover:underline"
              >
                Reset All Filters
              </Link>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {OFFICIAL_CATEGORIES.map((cat) => {
              const isActive = currentCategory === cat;
              return (
                <Link
                  key={cat}
                  href={`/online-class/courses?category=${encodeURIComponent(cat)}&difficulty=${currentDifficulty}&status=${currentStatus}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all border ${
                    isActive
                      ? "bg-brand-blue text-white border-brand-blue shadow-sm"
                      : "bg-white text-on-surface-variant border-outline-variant/80 hover:border-brand-blue hover:text-brand-blue"
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Course Grid */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-outline-variant/60 p-8">
            <p className="text-5xl mb-4">🔍</p>
            <h2 className="font-display font-bold text-xl text-brand-blue mb-2">No matching courses found</h2>
            <p className="text-on-surface-variant text-sm max-w-md mx-auto">
              We couldn&apos;t find any courses matching your selected criteria. Try resetting the category or difficulty filters.
            </p>
            <Link
              href="/online-class/courses"
              className="inline-block mt-5 px-6 py-2.5 rounded-full bg-brand-blue text-white text-xs font-bold hover:bg-brand-blue/90 transition-all shadow-md"
            >
              Reset Filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCourses.map((course, i) => (
              <CourseCard key={course.id || course.slug} course={course} index={i} />
            ))}
          </div>
        )}

        {/* Footer Support Banner */}
        <div className="mt-16 text-center bg-gradient-to-r from-brand-blue via-brand-blue/95 to-brand-blue text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl">
          <div className="max-w-2xl mx-auto relative z-10">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-bold mb-4 uppercase tracking-wider">
              Continuous Curriculum Expansion
            </span>
            <h2 className="font-display font-black text-2xl md:text-3xl text-white mb-3">
              Don&apos;t see the exact tech skill you want?
            </h2>
            <p className="text-white/75 text-sm md:text-base leading-relaxed mb-6">
              GenAlpha customizes live 1-on-1 learning paths based on individual learner goals, school needs, and career aspirations. Contact our curriculum coordinators to request a tailored syllabus.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-3.5 bg-secondary-container text-brand-blue font-display font-black rounded-full text-xs md:text-sm hover:scale-105 transition-all shadow-lg"
              >
                Request Custom Course →
              </Link>
              <Link
                href="/online-class/register"
                className="px-8 py-3.5 bg-white/10 text-white border border-white/20 font-display font-bold rounded-full text-xs md:text-sm hover:bg-white/20 transition-all"
              >
                Register for Classes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
