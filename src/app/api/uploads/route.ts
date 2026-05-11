import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { softwareAssetSchema } from "@/schemas/software.schema";

/**
 * POST /api/uploads
 * Register a software asset record after uploading the file to Supabase Storage.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = softwareAssetSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("software_assets")
      .insert([parsed.data])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, asset: data }, { status: 201 });
  } catch (err) {
    console.error("[UPLOADS API]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

/**
 * GET /api/uploads
 * List all published software assets (public endpoint).
 */
export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("software_assets")
      .select("id, name, version, description, file_url, created_at")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ assets: data });
  } catch (err) {
    console.error("[UPLOADS API]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
