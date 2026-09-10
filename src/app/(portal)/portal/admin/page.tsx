import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { StatCard } from "@/components/ui/Card";
import { Users, BookOpen, Inbox, Calendar, AlertCircle, TrendingUp } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Fetch summary counts
  const [applications, enrollments, learners, instructors] = await Promise.all([
    supabase.from("applications").select("id, status", { count: "exact" }),
    supabase.from("enrollments").select("id, status", { count: "exact" }).eq("status", "ACTIVE"),
    supabase.from("learner_profiles").select("id", { count: "exact" }),
    supabase.from("instructor_profiles").select("id", { count: "exact" }).eq("is_active", true),
  ]);

  const pendingApps = applications.data?.filter(a =>
    ["SUBMITTED", "UNDER_REVIEW", "INSTRUCTOR_MATCHING"].includes(a.status)
  ).length ?? 0;

  const ACTION_ITEMS = [
    { label: "new applications awaiting review", count: pendingApps, href: "/portal/admin/applications", icon: "inbox" },
  ].filter(item => item.count > 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display font-black text-2xl text-brand-blue">Admin Dashboard</h1>
        <p className="text-on-surface-variant text-sm mt-1">Platform overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active Learners"
          value={learners.count ?? 0}
          icon={<Users size={20} />}
        />
        <StatCard
          label="Active Instructors"
          value={instructors.count ?? 0}
          icon={<BookOpen size={20} />}
        />
        <StatCard
          label="Active Enrollments"
          value={enrollments.count ?? 0}
          icon={<TrendingUp size={20} />}
        />
        <StatCard
          label="Pending Applications"
          value={pendingApps}
          icon={<Inbox size={20} />}
        />
      </div>

      {/* Action required */}
      {ACTION_ITEMS.length > 0 && (
        <div className="bg-white rounded-2xl border border-outline-variant p-6">
          <h2 className="font-display font-bold text-base text-brand-blue mb-4 flex items-center gap-2">
            <AlertCircle size={18} className="text-amber-500" />
            Action Required
          </h2>
          <div className="space-y-3">
            {ACTION_ITEMS.map(item => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors border border-transparent hover:border-brand-blue/20"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[20px] text-brand-blue">{item.icon}</span>
                  <span className="text-sm font-medium text-on-surface">
                    <strong className="text-brand-blue">{item.count}</strong> {item.label}
                  </span>
                </div>
                <span className="text-brand-blue text-sm">→</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Quick Links */}
      <div className="bg-white rounded-2xl border border-outline-variant p-6">
        <h2 className="font-display font-bold text-base text-brand-blue mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Applications", href: "/portal/admin/applications", icon: "inbox" },
            { label: "Enrollments", href: "/portal/admin/enrollments", icon: "school" },
            { label: "Learners", href: "/portal/admin/learners", icon: "people" },
            { label: "Instructors", href: "/portal/admin/instructors", icon: "person_pin" },
            { label: "Courses", href: "/portal/admin/courses", icon: "menu_book" },
            { label: "Classes", href: "/portal/admin/classes", icon: "event" },
            { label: "Certificates", href: "/portal/admin/certificates", icon: "workspace_premium" },
            { label: "Payments", href: "/portal/admin/payments", icon: "payments" },
          ].map(item => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors text-center"
            >
              <span className="material-symbols-outlined text-[28px] text-brand-blue">{item.icon}</span>
              <span className="text-xs font-semibold text-on-surface">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
