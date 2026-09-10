import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function ParentDashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("first_name").eq("id", user.id).single();
  const { data: parentProfile } = await supabase.from("parent_profiles").select("id").eq("user_id", user.id).single();

  const wards = parentProfile
    ? (await supabase.from("learner_profiles").select("id, first_name, last_name").eq("parent_id", parentProfile.id)).data ?? []
    : [];

  const applications = parentProfile
    ? (await supabase.from("applications").select("id, status, course_id, courses(name)").eq("applicant_user_id", user.id).order("created_at", { ascending: false }).limit(5)).data ?? []
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display font-black text-2xl text-brand-blue">
          Welcome, {profile?.first_name ?? "Parent"} 👋
        </h1>
        <p className="text-on-surface-variant text-sm mt-1">Manage your wards&apos; learning journey</p>
      </div>

      {/* Wards overview */}
      <div className="bg-white rounded-2xl border border-outline-variant p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-base text-brand-blue">My Wards</h2>
          <Link href="/portal/parent/wards" className="text-sm text-brand-blue font-semibold hover:underline">View all →</Link>
        </div>
        {wards.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-4xl mb-3">👨‍👧</p>
            <p className="text-on-surface-variant text-sm mb-4">No wards added yet.</p>
            <Link href="/online-class/register" className="inline-flex px-6 py-2.5 bg-brand-blue text-secondary-container font-display font-black rounded-full text-sm">
              Register a Ward
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {wards.map((ward) => (
              <Link key={ward.id} href={`/portal/parent/wards/${ward.id}`}
                className="flex items-center gap-3 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container border border-transparent hover:border-brand-blue/20 transition-all">
                <div className="w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center text-secondary-container font-black">
                  {ward.first_name[0]}
                </div>
                <div>
                  <p className="font-semibold text-brand-blue text-sm">{ward.first_name} {ward.last_name}</p>
                  <p className="text-on-surface-variant text-xs">View progress →</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Recent applications */}
      <div className="bg-white rounded-2xl border border-outline-variant p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-base text-brand-blue">Recent Applications</h2>
        </div>
        {applications.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-on-surface-variant text-sm mb-4">No applications yet.</p>
            <Link href="/online-class/register" className="inline-flex px-6 py-2.5 bg-brand-blue text-secondary-container font-display font-black rounded-full text-sm">
              Register for a Class
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((app: any) => (
              <div key={app.id} className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low border border-outline-variant">
                <div>
                  <p className="font-semibold text-brand-blue text-sm">{app.courses?.name ?? "Course"}</p>
                  <p className="text-xs text-on-surface-variant font-mono">{app.id.slice(0, 8)}...</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  app.status === "ENROLLED" ? "bg-emerald-50 text-emerald-700" :
                  app.status === "SUBMITTED" ? "bg-blue-50 text-blue-700" :
                  "bg-amber-50 text-amber-700"
                }`}>
                  {app.status.replace(/_/g, " ")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
