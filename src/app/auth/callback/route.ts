import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/portal";

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      // Check if profile has a role; if not, set default
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      const role = profile?.role ?? "INDIVIDUAL";
      const rolePortal: Record<string, string> = {
        ADMIN: "/portal/admin",
        INSTRUCTOR: "/portal/instructor",
        PARENT: "/portal/parent",
        LEARNER: "/portal/learner",
        INDIVIDUAL: "/portal/individual",
      };

      const destination = next !== "/portal" ? next : (rolePortal[role] ?? "/portal");
      return NextResponse.redirect(`${origin}${destination}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=oauth_failed`);
}
