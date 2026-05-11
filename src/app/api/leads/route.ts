import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { leadSchema } from "@/schemas/lead.schema";

/**
 * POST /api/leads
 * Capture a lead from the contact / download form.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("leads")
      .insert([parsed.data])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, lead: data }, { status: 201 });
  } catch (err) {
    console.error("[LEADS API]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

/**
 * GET /api/leads
 * Retrieve all leads (admin use only — middleware handles auth).
 */
export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ leads: data });
  } catch (err) {
    console.error("[LEADS API]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
