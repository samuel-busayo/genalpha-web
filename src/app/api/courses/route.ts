import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { COURSES_CATALOGUE } from "@/lib/courses-data";
import { convertNgnToUsd } from "@/lib/currency";
import type { Course } from "@/types/database";

const THUMBNAIL_ALIASES: Record<string, string> = {
  "/images/courses/frontend.webp": "/images/courses/web-dev.jpg",
  "/images/courses/frontend.jpg": "/images/courses/web-dev.jpg",
  "/images/courses/python.webp": "/images/courses/python.jpg",
  "/images/courses/robotics.webp": "/images/courses/arduino.jpg",
  "/images/courses/robotics.jpg": "/images/courses/arduino.jpg",
  "/images/courses/ai-creativity.webp": "/images/courses/ai-productivity.jpg",
  "/images/courses/video-editing.webp": "/images/courses/ai-video.webp",
  "/images/courses/ict.webp": "/images/courses/digital-skills.webp",
};

function normalizeThumbnailUrl(url: string | null | undefined, slug?: string, category?: string): string {
  if (url && THUMBNAIL_ALIASES[url]) return THUMBNAIL_ALIASES[url];
  if (url) return url;
  if (slug?.includes("python")) return "/images/courses/python.jpg";
  if (slug?.includes("robotics") || slug?.includes("arduino")) return "/images/courses/arduino.jpg";
  if (slug?.includes("web") || slug?.includes("frontend")) return "/images/courses/web-dev.jpg";
  if (category === "Robotics") return "/images/courses/arduino.jpg";
  if (category === "Programming") return "/images/courses/web-dev.jpg";
  if (category === "Design") return "/images/courses/design.webp";
  return "/images/courses/digital-skills.webp";
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const difficulty = searchParams.get("difficulty");
  const featured = searchParams.get("featured");
  const status = searchParams.get("status"); // 'PUBLISHED', 'COMING_SOON', or 'ALL'

  try {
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
      .order("sort_order", { ascending: true });

    if (status && status !== "ALL") {
      query = query.eq("status", status);
    } else if (!status) {
      // Default to published (available) courses unless specified
      query = query.eq("status", "PUBLISHED");
    }

    if (category && category !== "All") query = query.eq("category", category);
    if (difficulty && difficulty !== "All") query = query.eq("difficulty", difficulty as "BEGINNER" | "INTERMEDIATE" | "ADVANCED");
    if (featured === "true") query = query.eq("is_featured", true);

    const { data, error } = await query;

    if (!error && data && data.length > 0) {
      const normalizedData = data.map((c: any) => ({
        ...c,
        thumbnail_url: normalizeThumbnailUrl(c.thumbnail_url, c.slug, c.category),
        price_per_hour_usd: c.price_per_hour_ngn ? convertNgnToUsd(c.price_per_hour_ngn) : c.price_per_hour_usd,
      }));
      return NextResponse.json({ success: true, data: normalizedData });
    }
  } catch {
    // Graceful fallback to static catalogue
  }

  // Fallback to static data
  let fallbackList = [...COURSES_CATALOGUE];

  if (status && status !== "ALL") {
    fallbackList = fallbackList.filter((c) => c.status === status);
  } else if (!status) {
    fallbackList = fallbackList.filter((c) => c.status === "PUBLISHED");
  }

  if (category && category !== "All") {
    fallbackList = fallbackList.filter((c) => c.category === category);
  }
  if (difficulty && difficulty !== "All") {
    fallbackList = fallbackList.filter((c) => c.difficulty === difficulty);
  }
  if (featured === "true") {
    fallbackList = fallbackList.filter((c) => c.is_featured);
  }

  const convertedFallback = fallbackList.map((c) => ({
    ...c,
    price_per_hour_usd: c.price_per_hour_ngn ? convertNgnToUsd(c.price_per_hour_ngn) : c.price_per_hour_usd,
  }));

  return NextResponse.json({ success: true, data: convertedFallback });
}
