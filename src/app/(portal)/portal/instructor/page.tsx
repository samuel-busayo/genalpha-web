import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function InstructorDashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("first_name").eq("id", user.id).single();
  const { data: instructorProfile } = await supabase.from("instructor_profiles").select("id, max_students").eq("user_id", user.id).single();

  const enrollments = instructorProfile
    ? (await supabase.from("enrollments").select("id, status, learner_profiles(first_name, last_name), courses(name)").eq("instructor_id", instructorProfile.id).eq("status", "ACTIVE")).data ?? []
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display font-black text-2xl text-brand-blue">
          Welcome, {profile?.first_name ?? "Instructor"} 👋
        </h1>
        <p className="text-on-surface-variant text-sm mt-1">Your teaching dashboard</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Students", value: enrollments.length },
          { label: "Max Capacity", value: instructorProfile?.max_students ?? 15 },
          { label: "Today's Classes", value: 0 },
          { label: "Pending Reports", value: 0 },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-outline-variant p-5 text-center">
            <p className="font-display font-black text-3xl text-brand-blue">{s.value}</p>
            <p className="text-on-surface-variant text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-outline-variant p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-base text-brand-blue">My Students</h2>
          <Link href="/portal/instructor/students" className="text-sm text-brand-blue font-semibold hover:underline">View all →</Link>
        </div>
        {enrollments.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-4xl mb-3">👩‍🎓</p>
            <p className="text-on-surface-variant text-sm">No active students yet. Check back after admin assigns you to an enrollment.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {enrollments.map((e: any) => (
              <div key={e.id} className="flex items-center gap-3 p-4 rounded-xl bg-surface-container-low border border-outline-variant">
                <div className="w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center text-secondary-container font-black text-sm">
                  {e.learner_profiles?.first_name?.[0] ?? "?"}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-brand-blue text-sm truncate">
                    {e.learner_profiles?.first_name} {e.learner_profiles?.last_name}
                  </p>
                  <p className="text-on-surface-variant text-xs truncate">{e.courses?.name}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {[
          { label: "My Classes", href: "/portal/instructor/classes", icon: "event" },
          { label: "Assignments", href: "/portal/instructor/assignments", icon: "assignment" },
          { label: "Reports", href: "/portal/instructor/reports", icon: "bar_chart" },
          { label: "Availability", href: "/portal/instructor/availability", icon: "schedule" },
        ].map(item => (
          <Link key={item.label} href={item.href} className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-outline-variant hover:border-brand-blue/30 hover:shadow-md transition-all">
            <span className="material-symbols-outlined text-[28px] text-brand-blue">{item.icon}</span>
            <span className="font-semibold text-brand-blue">{item.label}</span>
            <span className="ml-auto text-on-surface-variant">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
