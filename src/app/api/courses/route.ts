import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const difficulty = searchParams.get("difficulty");
  const featured = searchParams.get("featured");

  const supabase = await createClient();

  let query = supabase
    .from("courses")
    .select(`
      *,
      course_requirements(*),
      course_outcomes(*),
      course_modules(
        *,
        course_lessons(*)
      )
    `)
    .eq("status", "PUBLISHED")
    .order("sort_order", { ascending: true });

  if (category) query = query.eq("category", category);
  if (difficulty) query = query.eq("difficulty", difficulty as "BEGINNER" | "INTERMEDIATE" | "ADVANCED");
  if (featured === "true") query = query.eq("is_featured", true);

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, data });
}
