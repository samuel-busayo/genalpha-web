import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { BookOpen, Award, FileText } from "lucide-react";

export default async function LearnerDashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("first_name").eq("id", user.id).single();
  const { data: learnerProfile } = await supabase.from("learner_profiles").select("id, first_name").eq("user_id", user.id).single();

  const enrollments = learnerProfile
    ? (await supabase.from("enrollments").select("id, status, courses(name, slug), hours_consumed, hours_purchased").eq("learner_id", learnerProfile.id).eq("status", "ACTIVE")).data ?? []
    : [];

  const pendingAssignments = learnerProfile
    ? (await supabase.from("assignment_submissions").select("id").eq("learner_id", learnerProfile.id).in("status", ["PENDING", "SUBMITTED"])).count ?? 0
    : 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display font-black text-2xl text-brand-blue">
          Welcome back, {learnerProfile?.first_name ?? profile?.first_name ?? "Learner"} 🚀
        </h1>
        <p className="text-on-surface-variant text-sm mt-1">Keep up the great work!</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-outline-variant p-5 text-center">
          <p className="font-display font-black text-3xl text-brand-blue">{enrollments.length}</p>
          <p className="text-on-surface-variant text-xs mt-1">Active Courses</p>
        </div>
        <div className="bg-white rounded-2xl border border-outline-variant p-5 text-center">
          <p className="font-display font-black text-3xl text-brand-blue">{pendingAssignments}</p>
          <p className="text-on-surface-variant text-xs mt-1">Assignments</p>
        </div>
        <div className="bg-white rounded-2xl border border-outline-variant p-5 text-center">
          <p className="font-display font-black text-3xl text-secondary-container">🏆</p>
          <p className="text-on-surface-variant text-xs mt-1">Badges</p>
        </div>
      </div>

      {/* My Courses */}
      <div className="bg-white rounded-2xl border border-outline-variant p-6">
        <h2 className="font-display font-bold text-base text-brand-blue mb-5">My Courses</h2>
        {enrollments.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-4xl mb-3">📚</p>
            <p className="text-on-surface-variant text-sm mb-4">No active enrollments yet.</p>
            <Link href="/online-class/courses" className="inline-flex px-6 py-2.5 bg-brand-blue text-secondary-container font-display font-black rounded-full text-sm">
              Browse Courses
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {enrollments.map((e: any) => {
              const pct = e.hours_purchased > 0 ? Math.round((e.hours_consumed / e.hours_purchased) * 100) : 0;
              return (
                <div key={e.id} className="p-4 rounded-xl bg-surface-container-low border border-outline-variant">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-semibold text-brand-blue">{e.courses?.name}</p>
                    <span className="text-xs font-bold text-brand-blue">{pct}%</span>
                  </div>
                  <div className="w-full bg-outline-variant rounded-full h-2 mb-3">
                    <div className="bg-brand-blue h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="flex gap-3">
                    <Link href="/portal/learner/classes" className="text-xs text-brand-blue font-semibold hover:underline flex items-center gap-1">
                      <BookOpen size={12} /> Classes
                    </Link>
                    <Link href="/portal/learner/assignments" className="text-xs text-brand-blue font-semibold hover:underline flex items-center gap-1">
                      <FileText size={12} /> Assignments
                    </Link>
                    <Link href="/portal/learner/badges" className="text-xs text-brand-blue font-semibold hover:underline flex items-center gap-1">
                      <Award size={12} /> Badges
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
