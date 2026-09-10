import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { CreditCard, BookOpen, Award, FileText } from "lucide-react";

export default async function IndividualDashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("first_name").eq("id", user.id).single();
  const { data: learnerProfile } = await supabase.from("learner_profiles").select("id").eq("user_id", user.id).eq("is_individual", true).single();

  const enrollments = learnerProfile
    ? (await supabase.from("enrollments").select("id, status, hours_consumed, hours_purchased, courses(name)").eq("learner_id", learnerProfile.id).eq("status", "ACTIVE")).data ?? []
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display font-black text-2xl text-brand-blue">
          Welcome back, {profile?.first_name ?? "Learner"} 🎯
        </h1>
        <p className="text-on-surface-variant text-sm mt-1">Your personal learning dashboard</p>
      </div>

      {/* Active courses */}
      <div className="bg-white rounded-2xl border border-outline-variant p-6">
        <h2 className="font-display font-bold text-base text-brand-blue mb-5">My Learning</h2>
        {enrollments.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-4xl mb-3">🚀</p>
            <p className="text-on-surface-variant text-sm mb-4">Ready to start learning?</p>
            <Link href="/online-class/register" className="inline-flex px-6 py-2.5 bg-brand-blue text-secondary-container font-display font-black rounded-full text-sm">
              Register for a Class
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {enrollments.map((e: any) => {
              const remaining = e.hours_purchased - e.hours_consumed;
              const pct = e.hours_purchased > 0 ? Math.round((e.hours_consumed / e.hours_purchased) * 100) : 0;
              return (
                <div key={e.id} className="p-5 rounded-xl bg-surface-container-low border border-outline-variant">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-bold text-brand-blue">{e.courses?.name}</p>
                    <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">Active</span>
                  </div>
                  <div className="w-full bg-outline-variant rounded-full h-2 mb-2">
                    <div className="bg-brand-blue h-2 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-on-surface-variant">
                    <span>{e.hours_consumed}h used of {e.hours_purchased}h</span>
                    <span>{remaining}h remaining</span>
                  </div>
                  <div className="flex gap-3 mt-3">
                    <Link href="/portal/individual/classes" className="text-xs text-brand-blue font-semibold hover:underline flex items-center gap-1"><BookOpen size={12} /> Classes</Link>
                    <Link href="/portal/individual/assignments" className="text-xs text-brand-blue font-semibold hover:underline flex items-center gap-1"><FileText size={12} /> Assignments</Link>
                    <Link href="/portal/individual/billing" className="text-xs text-brand-blue font-semibold hover:underline flex items-center gap-1"><CreditCard size={12} /> Top Up Hours</Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "My Badges", href: "/portal/individual/badges", icon: "emoji_events" },
          { label: "Certificates", href: "/portal/individual/certificates", icon: "workspace_premium" },
          { label: "Billing", href: "/portal/individual/billing", icon: "payments" },
          { label: "Account", href: "/portal/individual/account", icon: "manage_accounts" },
        ].map(item => (
          <Link key={item.label} href={item.href}
            className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-outline-variant hover:border-brand-blue/30 hover:shadow-md transition-all text-center">
            <span className="material-symbols-outlined text-[28px] text-brand-blue">{item.icon}</span>
            <span className="text-xs font-semibold text-on-surface">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
