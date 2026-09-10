import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy_key_for_build');

const SchedulePrefSchema = z.object({
  day_of_week: z.number().int().min(0).max(6),
  start_time: z.string(),
  end_time: z.string(),
});

const ApplicationSchema = z.object({
  // Account
  account_type: z.enum(["individual", "parent"]),
  // Learner
  learner_first_name: z.string().min(1),
  learner_last_name: z.string().min(1),
  date_of_birth: z.string().optional(),
  current_school: z.string().optional(),
  education_level: z.string().optional(),
  prior_experience: z.string().optional(),
  learning_goal: z.string().optional(),
  // Course
  course_id: z.string().uuid(),
  difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  // Schedule
  timezone: z.string().min(1),
  preferred_currency: z.enum(["NGN", "USD"]),
  schedule_preferences: z.array(SchedulePrefSchema).min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = ApplicationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const supabase = await createClient();

    // Verify authenticated
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
    }

    // Get or create learner profile
    let learnerId: string;

    if (data.account_type === "individual") {
      // Individual: learner = themselves
      const { data: existing } = await supabase
        .from("learner_profiles")
        .select("id")
        .eq("user_id", user.id)
        .eq("is_individual", true)
        .single();

      if (existing) {
        learnerId = existing.id;
      } else {
        const { data: newLearner, error: learnerError } = await supabase
          .from("learner_profiles")
          .insert({
            user_id: user.id,
            first_name: data.learner_first_name,
            last_name: data.learner_last_name,
            date_of_birth: data.date_of_birth ?? null,
            current_school: data.current_school ?? null,
            education_level: data.education_level ?? null,
            prior_experience: data.prior_experience ?? null,
            learning_goal: data.learning_goal ?? null,
            timezone: data.timezone,
            is_individual: true,
          })
          .select("id")
          .single();

        if (learnerError || !newLearner) throw new Error("Could not create learner profile");
        learnerId = newLearner.id;
      }
    } else {
      // Parent: find or create parent profile, then create ward
      let parentProfileId: string;
      const { data: parentProfile } = await supabase
        .from("parent_profiles")
        .select("id")
        .eq("user_id", user.id)
        .single();

      if (parentProfile) {
        parentProfileId = parentProfile.id;
      } else {
        const { data: newParent, error: parentError } = await supabase
          .from("parent_profiles")
          .insert({ user_id: user.id })
          .select("id")
          .single();
        if (parentError || !newParent) throw new Error("Could not create parent profile");
        parentProfileId = newParent.id;
      }

      const { data: newWard, error: wardError } = await supabase
        .from("learner_profiles")
        .insert({
          parent_id: parentProfileId,
          first_name: data.learner_first_name,
          last_name: data.learner_last_name,
          date_of_birth: data.date_of_birth ?? null,
          current_school: data.current_school ?? null,
          education_level: data.education_level ?? null,
          prior_experience: data.prior_experience ?? null,
          learning_goal: data.learning_goal ?? null,
          timezone: data.timezone,
          is_individual: false,
        })
        .select("id")
        .single();

      if (wardError || !newWard) throw new Error("Could not create ward profile");
      learnerId = newWard.id;
    }

    // Create application
    const { data: application, error: appError } = await supabase
      .from("applications")
      .insert({
        applicant_user_id: user.id,
        learner_id: learnerId,
        course_id: data.course_id,
        difficulty: data.difficulty,
        preferred_currency: data.preferred_currency,
        status: "SUBMITTED",
      })
      .select("id")
      .single();

    if (appError || !application) throw new Error("Could not create application");

    // Insert schedule preferences
    await supabase.from("application_schedule_preferences").insert(
      data.schedule_preferences.map((pref, i) => ({
        application_id: application.id,
        preference_rank: i + 1,
        timezone: data.timezone,
        day_of_week: pref.day_of_week,
        start_time: pref.start_time,
        end_time: pref.end_time,
      }))
    );

    // Send confirmation email
    const { data: course } = await supabase
      .from("courses")
      .select("name")
      .eq("id", data.course_id)
      .single();

    const { data: profile } = await supabase
      .from("profiles")
      .select("first_name, last_name")
      .eq("id", user.id)
      .single();

    await resend.emails.send({
      from: "GenAlpha Online Class <contact@genalphaedtech.com>",
      to: [user.email!],
      subject: "Application Received — GenAlpha Online Class",
      html: `
        <div style="font-family:Inter,Helvetica,sans-serif;max-width:600px;margin:0 auto;padding:40px 20px;background:#f8f9fa;">
          <div style="background:#002147;padding:32px;border-radius:16px 16px 0 0;text-align:center;">
            <h1 style="color:#FFD700;margin:0;font-size:22px;font-weight:900;">Application Received ✓</h1>
            <p style="color:rgba(255,255,255,0.8);margin:8px 0 0;font-size:14px;">GenAlpha Online Class</p>
          </div>
          <div style="background:#ffffff;padding:32px;border-radius:0 0 16px 16px;border:1px solid #e2e8f0;">
            <p style="font-size:16px;color:#002147;font-weight:600;">Hi ${profile?.first_name ?? 'there'},</p>
            <p style="font-size:14px;color:#475569;line-height:1.7;">
              We've received your application for <strong>${course?.name ?? 'the selected course'}</strong>.
              Our team will review your application within 24–48 hours and reach out regarding instructor matching.
            </p>
            <div style="background:#f8fafc;border-left:3px solid #002147;padding:16px 20px;border-radius:0 8px 8px 0;margin:20px 0;">
              <p style="font-size:13px;color:#002147;font-weight:700;margin:0 0 4px;">Application Reference</p>
              <p style="font-size:12px;color:#475569;margin:0;font-family:monospace;">${application.id}</p>
            </div>
            <p style="font-size:14px;color:#475569;line-height:1.7;">
              You'll receive another email once an instructor has been matched and your KYI session is ready to be scheduled.
            </p>
            <a href="https://genalphaedtech.com/portal" style="display:inline-block;margin-top:20px;padding:12px 28px;background:#002147;color:#FFD700;text-decoration:none;font-weight:700;border-radius:8px;font-size:14px;">
              View Your Portal →
            </a>
          </div>
          <p style="text-align:center;font-size:12px;color:#94a3b8;margin-top:20px;">
            © ${new Date().getFullYear()} GenAlpha EdTech Solution Ltd
          </p>
        </div>
      `,
    });

    // Also notify admin
    await resend.emails.send({
      from: "GenAlpha Online Class <contact@genalphaedtech.com>",
      to: ["genalphaedtechltd@gmail.com"],
      subject: `New Online Class Application — ${data.learner_first_name} ${data.learner_last_name}`,
      html: `
        <p><strong>New application received.</strong></p>
        <p>Learner: ${data.learner_first_name} ${data.learner_last_name}</p>
        <p>Course: ${course?.name ?? data.course_id}</p>
        <p>Account type: ${data.account_type}</p>
        <p>Timezone: ${data.timezone}</p>
        <p>Application ID: ${application.id}</p>
        <a href="https://genalphaedtech.com/portal/admin/applications/${application.id}">View Application →</a>
      `,
    });

    return NextResponse.json({ success: true, applicationId: application.id });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
