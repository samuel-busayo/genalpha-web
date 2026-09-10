import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PortalShell } from "@/components/portal/PortalShell";
import type { UserRole } from "@/types/database";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, first_name, last_name, display_name, avatar_url")
    .eq("id", user.id)
    .single();

  const role = (profile?.role ?? "INDIVIDUAL") as UserRole;
  const displayName = profile?.display_name ?? profile?.first_name ?? user.email ?? "User";

  return (
    <PortalShell role={role} displayName={displayName} avatarUrl={profile?.avatar_url ?? undefined}>
      {children}
    </PortalShell>
  );
}
