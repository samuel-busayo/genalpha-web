import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { CourseCurriculum } from "@/components/online-class/CourseCurriculum";
import { CourseRequirements } from "@/components/online-class/CourseRequirements";
import { Clock, Users, Calendar, BookOpen, ArrowRight, CheckCircle, Sparkles, FolderGit2, AlertCircle, Info } from "lucide-react";
import { getCourseBySlug, COURSES_CATALOGUE } from "@/lib/courses-data";
import { COURSE_SYLLABUS_MAP } from "@/lib/syllabus-data";
import { convertNgnToUsd, formatUsd } from "@/lib/currency";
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
  // Fallbacks
  "AI & Creativity": "🧠",
  Creative: "🎬",
  ICT: "🖥️",
};

const DIFFICULTY_COLORS: Record<string, "success" | "warning" | "danger"> = {
  BEGINNER: "success", INTERMEDIATE: "warning", ADVANCED: "danger",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const staticCourse = getCourseBySlug(slug);

  if (staticCourse) {
    return {
      title: `${staticCourse.name} | GenAlpha Online Class`,
      description: staticCourse.short_description ?? "Live instructor-led technology course at GenAlpha Online Class.",
      alternates: { canonical: `/online-class/courses/${slug}` },
    };
  }

  try {
    const supabase = await createClient();
    const { data: course } = await supabase.from("courses").select("name, short_description").eq("slug", slug).single();
    if (course) {
      return {
        title: `${course.name} | GenAlpha Online Class`,
        description: course.short_description ?? "Live instructor-led technology course at GenAlpha Online Class.",
        alternates: { canonical: `/online-class/courses/${slug}` },
      };
    }
  } catch {
    // ignore
  }

  return {
    title: "Course | GenAlpha Online Class",
    description: "Live instructor-led technology course at GenAlpha Online Class.",
    alternates: { canonical: `/online-class/courses/${slug}` },
  };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Try static catalogue first (guaranteed complete with 26 courses)
  const staticCourse = getCourseBySlug(slug);

  let course: any = staticCourse;

  // If not found in static catalogue, attempt Supabase lookup
  if (!course) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("courses")
        .select(`*, course_requirements(*), course_outcomes(*), course_modules(*, course_lessons(*))`)
        .eq("slug", slug)
        .single();
      if (data) course = data;
    } catch {
      // ignore
    }
  }

  if (!course) notFound();

  // Ensure course is fully enriched with official per-hour syllabus & pacing
  const syllabusEntry = COURSE_SYLLABUS_MAP[slug];
  if (syllabusEntry) {
    course = {
      ...course,
      recommended_hours: syllabusEntry.recommended_hours,
      minimum_hours: syllabusEntry.minimum_hours,
      practical_project: course.practical_project || syllabusEntry.practical_project,
      extend_if: course.extend_if || syllabusEntry.extend_if,
      syllabus_hours: course.syllabus_hours || syllabusEntry.hours,
    };
  }

  const icon = CATEGORY_ICONS[course.category ?? ""] ?? "📚";
  const diffVariant = DIFFICULTY_COLORS[course.difficulty as "BEGINNER" | "INTERMEDIATE" | "ADVANCED"] ?? "default";
  const isComingSoon = course.status === "COMING_SOON";

  const modules = course.course_modules ?? [];
  const requirements = course.course_requirements ?? [];
  const outcomes = course.course_outcomes ?? [];
  const coreAreas: string[] = course.core_areas ?? [];
  const practicalProject: string | null = course.practical_project ?? null;

  // Prerequisite details
  const prereqType = course.prerequisite_type;
  const prereqText = course.prerequisite_text ?? (
    prereqType === "REQUIRED" ? "🔴 Required Prerequisite — Previous foundational knowledge is expected." :
    prereqType === "RECOMMENDED" ? "🟡 Recommended Prerequisite — Having background knowledge makes this course easier." :
    "🟢 No Prior Knowledge — Anyone can start without previous experience."
  );

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <div className={`py-12 md:py-16 relative overflow-hidden ${
        isComingSoon
          ? "bg-gradient-to-r from-slate-900 via-brand-blue to-slate-900 text-white"
          : "bg-brand-blue text-white"
      }`}>
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative">
          <Link href="/online-class/courses" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-xs md:text-sm mb-6 transition-colors font-semibold">
            ← Back to All Courses
          </Link>

          {isComingSoon && (
            <div className="mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400 text-amber-950 text-xs font-black uppercase tracking-wider shadow-md">
              <Sparkles size={13} />
              <span>Coming Soon — Curriculum Preview</span>
            </div>
          )}

          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center text-5xl shrink-0 shadow-inner border border-white/10">
              {icon}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant={diffVariant}>
                  {course.difficulty.charAt(0) + course.difficulty.slice(1).toLowerCase()}
                </Badge>
                {course.category && (
                  <Badge variant="default" className="bg-white/10 text-white border-white/20">
                    {course.category}
                  </Badge>
                )}
                {course.is_featured && <Badge variant="yellow">Featured</Badge>}
              </div>
              <h1 className="font-display font-black text-3xl md:text-5xl text-white leading-tight mb-3">
                {course.name}
              </h1>
              <p className="text-white/80 text-base md:text-lg max-w-3xl leading-relaxed">
                {course.description || course.short_description}
              </p>
              <div className="flex flex-wrap gap-5 mt-6 text-white/70 text-xs md:text-sm">
                {course.target_age_min && (
                  <span className="flex items-center gap-1.5">
                    <Users size={15} className="text-secondary-container" /> Ages {course.target_age_min}+
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Calendar size={15} className="text-secondary-container" /> Flexible schedule (1–3× / week)
                </span>
                {course.recommended_hours && (
                  <span className="flex items-center gap-1.5">
                    <Clock size={15} className="text-secondary-container" /> {course.recommended_hours} hrs syllabus ({course.minimum_hours} hrs min)
                  </span>
                )}
                {course.session_duration_hrs && (
                  <span className="flex items-center gap-1.5">
                    <Clock size={15} className="text-secondary-container" /> {course.session_duration_hrs}hr sessions
                  </span>
                )}
                {course.duration_estimate && (
                  <span className="flex items-center gap-1.5">
                    <BookOpen size={15} className="text-secondary-container" /> {course.duration_estimate}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Prerequisite Guidance Box */}
            <div className={`rounded-2xl p-5 border ${
              prereqType === "REQUIRED" ? "bg-rose-50/70 border-rose-200 text-rose-900" :
              prereqType === "RECOMMENDED" ? "bg-amber-50/70 border-amber-200 text-amber-900" :
              "bg-emerald-50/70 border-emerald-200 text-emerald-900"
            }`}>
              <div className="flex items-start gap-3">
                <div className="text-xl shrink-0 mt-0.5">
                  {prereqType === "REQUIRED" ? "🔴" : prereqType === "RECOMMENDED" ? "🟡" : "🟢"}
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm md:text-base mb-1">
                    Prerequisite: {prereqType === "REQUIRED" ? "Required Prior Knowledge" : prereqType === "RECOMMENDED" ? "Recommended Prerequisite" : "No Prior Knowledge Needed"}
                  </h3>
                  <p className="text-xs md:text-sm leading-relaxed opacity-90">
                    {prereqText}
                  </p>
                </div>
              </div>
            </div>

            {/* Core Areas Covered */}
            {coreAreas.length > 0 && (
              <div>
                <h2 className="font-display font-black text-xl text-brand-blue mb-4">Core Areas Covered</h2>
                <div className="flex flex-wrap gap-2">
                  {coreAreas.map((area, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/60 text-brand-blue font-semibold text-xs md:text-sm"
                    >
                      ✓ {area}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Practical Project Highlight */}
            {practicalProject && (
              <div className="bg-brand-blue/5 border border-brand-blue/20 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-brand-blue text-white flex items-center justify-center shrink-0">
                    <FolderGit2 size={20} />
                  </div>
                  <h2 className="font-display font-black text-lg text-brand-blue">
                    Practical Capstone Project
                  </h2>
                </div>
                <p className="text-on-surface text-sm md:text-base leading-relaxed pl-12">
                  {practicalProject}
                </p>
              </div>
            )}

            {/* Learning outcomes */}
            {outcomes.length > 0 && (
              <div>
                <h2 className="font-display font-black text-xl text-brand-blue mb-4">What You&apos;ll Master</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {outcomes
                    .sort((a: any, b: any) => a.sort_order - b.sort_order)
                    .map((o: any) => (
                      <div key={o.id} className="flex items-start gap-3 p-3 rounded-xl bg-white border border-outline-variant/60">
                        <CheckCircle size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <p className="text-xs md:text-sm text-on-surface leading-relaxed">{o.outcome}</p>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Curriculum */}
            {(modules.length > 0 || (course.syllabus_hours && course.syllabus_hours.length > 0)) && (
              <div>
                <h2 className="font-display font-black text-xl text-brand-blue mb-4">
                  Per-Hour Syllabus & Course Curriculum
                </h2>
                <CourseCurriculum
                  modules={modules}
                  syllabusHours={course.syllabus_hours}
                  extendIf={course.extend_if}
                  recommendedHours={course.recommended_hours}
                  minimumHours={course.minimum_hours}
                />
              </div>
            )}

            {/* Requirements */}
            {requirements.length > 0 && (
              <div>
                <h2 className="font-display font-black text-xl text-brand-blue mb-4">Equipment & Prerequisites</h2>
                <CourseRequirements requirements={requirements} />
              </div>
            )}
          </div>

          {/* Right: Sticky Enrollment Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl border border-outline-variant shadow-xl p-6 md:p-7 sticky top-24">
              {isComingSoon ? (
                <div className="text-center mb-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black uppercase tracking-wider mb-2">
                    Coming Soon Track
                  </span>
                  <p className="text-xs text-on-surface-variant mb-1">Target Price (Upon Launch)</p>
                  {course.price_per_hour_ngn && (
                    <p className="font-display font-black text-3xl text-brand-blue">
                      ₦{course.price_per_hour_ngn.toLocaleString()}
                      <span className="text-sm font-normal text-on-surface-variant">/hr</span>
                    </p>
                  )}
                  {(course.price_per_hour_usd || course.price_per_hour_ngn) && (
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {formatUsd(course.price_per_hour_ngn ? convertNgnToUsd(course.price_per_hour_ngn) : course.price_per_hour_usd)} USD/hr international
                    </p>
                  )}
                </div>
              ) : (
                <div className="text-center mb-6">
                  <p className="text-on-surface-variant text-xs uppercase font-bold tracking-wider mb-1">Live Online Tuition</p>
                  {course.price_per_hour_ngn && (
                    <p className="font-display font-black text-3xl text-brand-blue">
                      ₦{course.price_per_hour_ngn.toLocaleString()}
                      <span className="text-base font-normal text-on-surface-variant">/hr</span>
                    </p>
                  )}
                  {(course.price_per_hour_usd || course.price_per_hour_ngn) && (
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {formatUsd(course.price_per_hour_ngn ? convertNgnToUsd(course.price_per_hour_ngn) : course.price_per_hour_usd)} USD/hr for international learners
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-3 mb-6 text-xs md:text-sm">
                {[
                  { label: "Delivery", value: "Live 1-on-1 or Small Cohort" },
                  { label: "Pacing", value: "Flexible (1–3 sessions/week)" },
                  ...(course.recommended_hours ? [{ label: "Standard syllabus", value: `${course.recommended_hours} hours recommended` }] : []),
                  ...(course.minimum_hours ? [{ label: "Accelerated pace", value: `${course.minimum_hours} hours minimum` }] : []),
                  ...(course.session_duration_hrs ? [{ label: "Session length", value: `${course.session_duration_hrs} hours` }] : []),
                  ...(course.duration_estimate ? [{ label: "Estimated duration", value: course.duration_estimate }] : []),
                  { label: "Certificate", value: "Eligible upon completion" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between py-1.5 border-b border-outline-variant/40">
                    <span className="text-on-surface-variant">{item.label}</span>
                    <span className="font-semibold text-brand-blue text-right">{item.value}</span>
                  </div>
                ))}
              </div>

              {isComingSoon ? (
                <div className="space-y-3">
                  <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 leading-relaxed">
                    <p className="font-bold mb-0.5">Applications Open Soon</p>
                    This course curriculum is in final review. Join our priority notification waitlist to be notified first when registration begins.
                  </div>
                  <Link
                    href={`/contact?subject=${encodeURIComponent(`Waitlist Inquiry: ${course.name}`)}`}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-amber-400 text-amber-950 font-display font-black rounded-xl text-xs md:text-sm hover:bg-amber-300 transition-all shadow-md"
                  >
                    Join Priority Waitlist
                    <ArrowRight size={15} />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  <Link
                    href={`/online-class/register?course=${course.id}&slug=${course.slug}`}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-brand-blue text-white font-display font-black rounded-xl text-sm hover:bg-brand-blue/90 transition-all shadow-md hover:shadow-lg"
                  >
                    Register for This Course
                    <ArrowRight size={16} />
                  </Link>
                  <p className="text-center text-[11px] text-on-surface-variant">
                    ✓ Free Know Your Instructor (KYI) session before payment
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
