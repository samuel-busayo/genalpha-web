import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { CourseCurriculum } from "@/components/online-class/CourseCurriculum";
import { CourseRequirements } from "@/components/online-class/CourseRequirements";
import { Clock, Users, Calendar, BookOpen, ArrowRight, CheckCircle } from "lucide-react";

const CATEGORY_ICONS: Record<string, string> = {
  Programming: "💻", Robotics: "🤖", Design: "🎨",
  "AI & Creativity": "🧠", Creative: "🎬", ICT: "🖥️",
};
const DIFFICULTY_COLORS: Record<string, "success" | "warning" | "danger"> = {
  BEGINNER: "success", INTERMEDIATE: "warning", ADVANCED: "danger",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: course } = await supabase.from("courses").select("name, short_description").eq("slug", slug).single();
  return {
    title: course ? `${course.name} | GenAlpha Online Class` : "Course | GenAlpha Online Class",
    description: course?.short_description ?? "Live instructor-led technology course at GenAlpha Online Class.",
    alternates: { canonical: `/online-class/courses/${slug}` },
  };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: course } = await supabase
    .from("courses")
    .select(`*, course_requirements(*), course_outcomes(*), course_modules(*, course_lessons(*))`)
    .eq("slug", slug)
    .eq("status", "PUBLISHED")
    .single();

  if (!course) notFound();

  const icon = CATEGORY_ICONS[course.category ?? ""] ?? "📚";
  const diffVariant = DIFFICULTY_COLORS[course.difficulty] ?? "default";
  const modules = (course as any).course_modules ?? [];
  const requirements = (course as any).course_requirements ?? [];
  const outcomes = (course as any).course_outcomes ?? [];

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <div className="bg-brand-blue py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative">
          <Link href="/online-class/courses" className="inline-flex items-center gap-1.5 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            ← All Courses
          </Link>
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center text-5xl shrink-0">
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
              <p className="text-white/75 text-base md:text-lg max-w-3xl">{course.description}</p>
              <div className="flex flex-wrap gap-5 mt-5 text-white/70 text-sm">
                {course.target_age_min && (
                  <span className="flex items-center gap-1.5"><Users size={15}/> Ages {course.target_age_min}+</span>
                )}
                <span className="flex items-center gap-1.5"><Calendar size={15}/> {course.sessions_per_week}× per week</span>
                {course.session_duration_hrs && (
                  <span className="flex items-center gap-1.5"><Clock size={15}/> {course.session_duration_hrs}hr sessions</span>
                )}
                {course.duration_estimate && (
                  <span className="flex items-center gap-1.5"><BookOpen size={15}/> {course.duration_estimate}</span>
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
            {/* Requirements */}
            {requirements.length > 0 && (
              <div>
                <h2 className="font-display font-black text-xl text-brand-blue mb-4">What You&apos;ll Need</h2>
                <CourseRequirements requirements={requirements} />
              </div>
            )}

            {/* Learning outcomes */}
            {outcomes.length > 0 && (
              <div>
                <h2 className="font-display font-black text-xl text-brand-blue mb-4">What You&apos;ll Learn</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {outcomes
                    .sort((a: any, b: any) => a.sort_order - b.sort_order)
                    .map((o: any) => (
                      <div key={o.id} className="flex items-start gap-3">
                        <CheckCircle size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-on-surface leading-relaxed">{o.outcome}</p>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Curriculum */}
            {modules.length > 0 && (
              <div>
                <h2 className="font-display font-black text-xl text-brand-blue mb-4">
                  Curriculum — {modules.length} Module{modules.length !== 1 ? "s" : ""}
                </h2>
                <CourseCurriculum modules={modules} />
              </div>
            )}
          </div>

          {/* Right: Sticky enrollment card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-outline-variant shadow-lg p-6 sticky top-24">
              <div className="text-center mb-5">
                <p className="text-on-surface-variant text-sm mb-1">Starting from</p>
                {course.price_per_hour_ngn && (
                  <p className="font-display font-black text-3xl text-brand-blue">
                    ₦{course.price_per_hour_ngn.toLocaleString()}
                    <span className="text-base font-normal text-on-surface-variant">/hr</span>
                  </p>
                )}
                {course.price_per_hour_usd && (
                  <p className="text-sm text-on-surface-variant mt-0.5">
                    ${course.price_per_hour_usd} USD/hr for international learners
                  </p>
                )}
              </div>

              <div className="space-y-3 mb-5 text-sm">
                {[
                  { label: "Format", value: "Live, instructor-led" },
                  { label: "Sessions", value: `${course.sessions_per_week}× per week` },
                  ...(course.session_duration_hrs ? [{ label: "Duration per session", value: `${course.session_duration_hrs} hours` }] : []),
                  ...(course.minimum_hours ? [{ label: "Minimum package", value: `${course.minimum_hours} hours` }] : []),
                  ...(course.duration_estimate ? [{ label: "Estimated completion", value: course.duration_estimate }] : []),
                ].map((item) => (
                  <div key={item.label} className="flex justify-between">
                    <span className="text-on-surface-variant">{item.label}</span>
                    <span className="font-medium text-brand-blue">{item.value}</span>
                  </div>
                ))}
              </div>

              <Link
                href={`/online-class/register?course=${course.id}&slug=${course.slug}`}
                className="w-full flex items-center justify-center gap-2 py-4 bg-brand-blue text-secondary-container font-display font-black rounded-xl text-sm hover:bg-brand-blue/90 transition-colors shadow-md hover:shadow-lg"
              >
                Register for This Course
                <ArrowRight size={16} />
              </Link>

              <p className="text-center text-xs text-on-surface-variant mt-3">
                Free KYI session included before enrollment
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
