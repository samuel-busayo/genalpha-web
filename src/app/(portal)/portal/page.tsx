import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/database";

export default async function PortalRedirectPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const role = (profile?.role ?? "INDIVIDUAL") as UserRole;

  const rolePortal: Record<UserRole, string> = {
    ADMIN: "/portal/admin",
    INSTRUCTOR: "/portal/instructor",
    PARENT: "/portal/parent",
    LEARNER: "/portal/learner",
    INDIVIDUAL: "/portal/individual",
  };

  redirect(rolePortal[role] ?? "/portal/individual");
}
