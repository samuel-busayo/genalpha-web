"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Stepper } from "@/components/ui/Stepper";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { User, Users, CheckCircle } from "lucide-react";
import { convertNgnToUsd, formatDualPrice, formatNgn, formatUsd } from "@/lib/currency";
import type { Course, SchedulePreference } from "@/types/database";

const STEPS = [
  { id: 1, label: "Account Type" },
  { id: 2, label: "Learner Info" },
  { id: 3, label: "Course" },
  { id: 4, label: "Schedule" },
  { id: 5, label: "Review" },
];

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const IANA_TIMEZONES = [
  { value: "Africa/Lagos", label: "Lagos / Abuja (WAT, UTC+1)" },
  { value: "America/Toronto", label: "Toronto / Calgary (EST/MST)" },
  { value: "Europe/London", label: "London (GMT/BST)" },
  { value: "America/New_York", label: "New York (EST)" },
  { value: "Europe/Paris", label: "Paris / Rome (CET)" },
  { value: "Asia/Dubai", label: "Dubai (GST, UTC+4)" },
  { value: "Africa/Nairobi", label: "Nairobi (EAT, UTC+3)" },
];

const EDUCATION_LEVELS = [
  { value: "Primary", label: "Primary School" },
  { value: "JSS", label: "Junior Secondary (JSS)" },
  { value: "SSS", label: "Senior Secondary (SSS)" },
  { value: "University", label: "University / College" },
  { value: "Adult", label: "Adult Learner" },
];

function RegistrationForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [step, setStep] = useState(1);
  const [accountType, setAccountType] = useState<"individual" | "parent">("individual");
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  // Form state
  const [learnerInfo, setLearnerInfo] = useState({
    first_name: "", last_name: "", date_of_birth: "",
    current_school: "", education_level: "", prior_experience: "", learning_goal: "",
  });
  const [courseSelection, setCourseSelection] = useState({
    course_id: searchParams.get("course") ?? "",
    difficulty: "BEGINNER" as "BEGINNER" | "INTERMEDIATE" | "ADVANCED",
  });
  const [scheduleInfo, setScheduleInfo] = useState({
    timezone: "Africa/Lagos",
    preferred_currency: "NGN" as "NGN" | "USD",
    preferences: [{ day_of_week: 6, start_time: "10:00", end_time: "12:00" }] as SchedulePreference[],
  });

  useEffect(() => {
    // Check auth
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      setIsLoggedIn(!!user);
    });
    // Load courses
    fetch("/api/courses")
      .then((r) => r.json())
      .then(({ data }) => setCourses(data ?? []));
  }, []);

  const setLearner = (field: keyof typeof learnerInfo) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setLearnerInfo((f) => ({ ...f, [field]: e.target.value }));

  const addSchedulePref = () => {
    if (scheduleInfo.preferences.length < 3) {
      setScheduleInfo((s) => ({
        ...s,
        preferences: [...s.preferences, { day_of_week: 1, start_time: "17:00", end_time: "19:00" }],
      }));
    }
  };
  const removeSchedulePref = (i: number) => {
    setScheduleInfo((s) => ({
      ...s,
      preferences: s.preferences.filter((_, idx) => idx !== i),
    }));
  };
  const updatePref = (i: number, field: keyof SchedulePreference, value: string | number) => {
    setScheduleInfo((s) => {
      const prefs = [...s.preferences];
      prefs[i] = { ...prefs[i], [field]: value };
      return { ...s, preferences: prefs };
    });
  };

  const selectedCourse = courses.find(
    (c) => c.id === courseSelection.course_id || c.slug === courseSelection.course_id || (searchParams.get("slug") && c.slug === searchParams.get("slug"))
  );

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    if (!isLoggedIn) {
      router.push("/register?redirectTo=/online-class/register");
      return;
    }

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          account_type: accountType,
          learner_first_name: learnerInfo.first_name,
          learner_last_name: learnerInfo.last_name,
          date_of_birth: learnerInfo.date_of_birth || undefined,
          current_school: learnerInfo.current_school || undefined,
          education_level: learnerInfo.education_level || undefined,
          prior_experience: learnerInfo.prior_experience || undefined,
          learning_goal: learnerInfo.learning_goal || undefined,
          course_id: courseSelection.course_id,
          difficulty: courseSelection.difficulty,
          timezone: scheduleInfo.timezone,
          preferred_currency: scheduleInfo.preferred_currency,
          schedule_preferences: scheduleInfo.preferences,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error ?? "Submission failed");
      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-emerald-500" />
        </div>
        <h2 className="font-display font-black text-3xl text-brand-blue mb-3">Application Submitted!</h2>
        <p className="text-on-surface-variant mb-2 max-w-md mx-auto">
          We've received your application. Our team will review it within 24–48 hours and reach out about instructor matching.
        </p>
        <p className="text-sm text-on-surface-variant mb-8">Check your email for a confirmation with your application reference.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/portal" className="px-8 py-3 bg-brand-blue text-secondary-container font-display font-black rounded-full text-sm hover:scale-105 transition-all">
            Go to Portal
          </Link>
          <Link href="/online-class/courses" className="px-8 py-3 border-2 border-brand-blue text-brand-blue font-display font-black rounded-full text-sm hover:bg-brand-blue hover:text-white transition-all">
            Browse More Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Stepper steps={STEPS} currentStep={step} className="mb-8" />

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm mb-6">
          {error}
        </div>
      )}

      {/* Step 1: Account Type */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display font-black text-xl text-brand-blue mb-1">Who are you registering?</h2>
            <p className="text-on-surface-variant text-sm">This determines how your account is set up.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {(["individual", "parent"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setAccountType(type)}
                className={cn(
                  "flex flex-col items-center gap-4 p-6 rounded-2xl border-2 transition-all duration-200 text-left",
                  accountType === type
                    ? "border-brand-blue bg-brand-blue/5 shadow-md"
                    : "border-outline-variant hover:border-brand-blue/40 bg-white"
                )}
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", accountType === type ? "bg-brand-blue text-white" : "bg-surface-container text-on-surface-variant")}>
                  {type === "individual" ? <User size={26} /> : <Users size={26} />}
                </div>
                <div>
                  <p className="font-display font-bold text-brand-blue mb-1">
                    {type === "individual" ? "Myself" : "My child / ward"}
                  </p>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    {type === "individual"
                      ? "I'm the learner. I'll manage my own account and enrollment."
                      : "I'm registering my child. I'll manage their learning and payments."}
                  </p>
                </div>
                {accountType === type && (
                  <CheckCircle size={20} className="text-brand-blue self-end ml-auto" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Learner Info */}
      {step === 2 && (
        <div className="space-y-5">
          <div>
            <h2 className="font-display font-black text-xl text-brand-blue mb-1">
              {accountType === "individual" ? "About You" : "About Your Child / Ward"}
            </h2>
            <p className="text-on-surface-variant text-sm">We use this to set up the learner&apos;s profile.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input id="reg-first-name" label="First name" value={learnerInfo.first_name} onChange={setLearner("first_name")} required placeholder="Ada" />
            <Input id="reg-last-name" label="Last name" value={learnerInfo.last_name} onChange={setLearner("last_name")} required placeholder="Okafor" />
          </div>
          <Input id="reg-dob" type="date" label="Date of birth (optional)" value={learnerInfo.date_of_birth} onChange={setLearner("date_of_birth")} />
          <Input id="reg-school" label="Current school (optional)" value={learnerInfo.current_school} onChange={setLearner("current_school")} placeholder="e.g. Kings College Lagos" />
          <Select
            id="reg-education"
            label="Education level"
            value={learnerInfo.education_level}
            onChange={(e) => setLearnerInfo((f) => ({ ...f, education_level: e.target.value }))}
            options={EDUCATION_LEVELS}
            placeholder="Select level"
          />
          <Textarea
            id="reg-experience"
            label="Previous tech experience (optional)"
            value={learnerInfo.prior_experience}
            onChange={setLearner("prior_experience")}
            placeholder="e.g. I've tried Scratch before but want to learn real coding..."
          />
          <Textarea
            id="reg-goal"
            label="Learning goal (optional)"
            value={learnerInfo.learning_goal}
            onChange={setLearner("learning_goal")}
            placeholder="e.g. I want to build my own website and maybe get a tech job..."
          />
        </div>
      )}

      {/* Step 3: Course */}
      {step === 3 && (
        <div className="space-y-5">
          <div>
            <h2 className="font-display font-black text-xl text-brand-blue mb-1">Select a Course</h2>
            <p className="text-on-surface-variant text-sm">Choose the course and level you&apos;d like to start with.</p>
          </div>
          {courses.length === 0 ? (
            <p className="text-on-surface-variant">Loading courses...</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              {courses.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCourseSelection((s) => ({ ...s, course_id: c.id }))}
                  className={cn(
                    "p-4 rounded-xl border-2 text-left transition-all duration-200",
                    courseSelection.course_id === c.id
                      ? "border-brand-blue bg-brand-blue/5"
                      : "border-outline-variant hover:border-brand-blue/40 bg-white"
                  )}
                >
                  <p className="font-semibold text-brand-blue text-sm mb-0.5">{c.name}</p>
                  <p className="text-on-surface-variant text-xs line-clamp-2">{c.short_description}</p>
                  {c.price_per_hour_ngn && (
                    <p className="text-xs font-bold text-brand-blue mt-2">
                      {formatDualPrice(c.price_per_hour_ngn, c.price_per_hour_usd)}
                    </p>
                  )}
                </button>
              ))}
            </div>
          )}
          {selectedCourse && (
            <div className="bg-surface-container-low rounded-xl p-4">
              <p className="text-xs font-semibold text-on-surface-variant mb-2 uppercase tracking-wider">Selected</p>
              <p className="font-bold text-brand-blue">{selectedCourse.name}</p>
              {selectedCourse.minimum_hours && (
                <p className="text-xs text-on-surface-variant mt-1">Minimum {selectedCourse.minimum_hours} hours to start</p>
              )}
            </div>
          )}
          <Select
            id="reg-difficulty"
            label="Level"
            value={courseSelection.difficulty}
            onChange={(e) => setCourseSelection((s) => ({ ...s, difficulty: e.target.value as any }))}
            options={[
              { value: "BEGINNER", label: "Beginner — No prior experience needed" },
              { value: "INTERMEDIATE", label: "Intermediate — Some experience required" },
              { value: "ADVANCED", label: "Advanced — Solid foundation needed" },
            ]}
          />
        </div>
      )}

      {/* Step 4: Schedule */}
      {step === 4 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display font-black text-xl text-brand-blue mb-1">Timezone & Schedule Preferences</h2>
            <p className="text-on-surface-variant text-sm">Add up to 3 preferred time windows. We'll try to match one with an available instructor.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Select
              id="reg-timezone"
              label="Your timezone"
              value={scheduleInfo.timezone}
              onChange={(e) => setScheduleInfo((s) => ({ ...s, timezone: e.target.value }))}
              options={IANA_TIMEZONES}
            />
            <Select
              id="reg-currency"
              label="Preferred billing currency"
              value={scheduleInfo.preferred_currency}
              onChange={(e) => setScheduleInfo((s) => ({ ...s, preferred_currency: e.target.value as any }))}
              options={[
                { value: "NGN", label: "₦ Nigerian Naira (NGN)" },
                { value: "USD", label: "$ US Dollar (USD)" },
              ]}
            />
          </div>
          <div className="space-y-4">
            {scheduleInfo.preferences.map((pref, i) => (
              <div key={i} className="bg-surface-container-low rounded-xl p-4 space-y-3 border border-outline-variant">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-brand-blue">
                    {i === 0 ? "1st Preference" : i === 1 ? "2nd Preference" : "3rd Preference"}
                  </p>
                  {i > 0 && (
                    <button onClick={() => removeSchedulePref(i)} className="text-xs text-red-500 hover:underline">Remove</button>
                  )}
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  <Select
                    id={`pref-day-${i}`}
                    label="Day"
                    value={String(pref.day_of_week)}
                    onChange={(e) => updatePref(i, "day_of_week", Number(e.target.value))}
                    options={DAYS.map((d, idx) => ({ value: String(idx), label: d }))}
                  />
                  <Input
                    id={`pref-start-${i}`}
                    type="time"
                    label="Start time"
                    value={pref.start_time}
                    onChange={(e) => updatePref(i, "start_time", e.target.value)}
                  />
                  <Input
                    id={`pref-end-${i}`}
                    type="time"
                    label="End time"
                    value={pref.end_time}
                    onChange={(e) => updatePref(i, "end_time", e.target.value)}
                  />
                </div>
              </div>
            ))}
            {scheduleInfo.preferences.length < 3 && (
              <button
                onClick={addSchedulePref}
                className="w-full py-3 rounded-xl border-2 border-dashed border-outline-variant text-on-surface-variant text-sm hover:border-brand-blue hover:text-brand-blue transition-colors"
              >
                + Add another time preference
              </button>
            )}
          </div>
        </div>
      )}

      {/* Step 5: Review */}
      {step === 5 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display font-black text-xl text-brand-blue mb-1">Review Your Application</h2>
            <p className="text-on-surface-variant text-sm">Everything look right? Submit and we&apos;ll get started.</p>
          </div>
          <div className="space-y-3">
            {[
              { label: "Registering", value: accountType === "individual" ? "Myself" : "My child / ward" },
              { label: "Learner", value: `${learnerInfo.first_name} ${learnerInfo.last_name}` },
              { label: "Course", value: selectedCourse?.name ?? "—" },
              { label: "Level", value: courseSelection.difficulty.charAt(0) + courseSelection.difficulty.slice(1).toLowerCase() },
              { label: "Timezone", value: IANA_TIMEZONES.find(t => t.value === scheduleInfo.timezone)?.label ?? scheduleInfo.timezone },
              { label: "Currency", value: scheduleInfo.preferred_currency === "NGN" ? "₦ Nigerian Naira" : "$ US Dollar" },
              ...(selectedCourse?.price_per_hour_ngn
                ? [
                    {
                      label: "Estimated tuition",
                      value:
                        scheduleInfo.preferred_currency === "USD"
                          ? `${formatUsd(convertNgnToUsd(selectedCourse.price_per_hour_ngn))}/hr`
                          : `${formatNgn(selectedCourse.price_per_hour_ngn)}/hr`,
                    },
                  ]
                : []),
              {
                label: "Schedule preferences",
                value: scheduleInfo.preferences.map(
                  (p, i) => `${i + 1}. ${DAYS[p.day_of_week]} ${p.start_time}–${p.end_time}`
                ).join(" · "),
              },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-start gap-4 py-3 border-b border-outline-variant last:border-0">
                <p className="text-sm text-on-surface-variant shrink-0">{item.label}</p>
                <p className="text-sm font-semibold text-brand-blue text-right">{item.value}</p>
              </div>
            ))}
          </div>

          {!isLoggedIn && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
              <strong>You need an account to submit.</strong> After clicking Submit, you&apos;ll be redirected to create an account. Your application details will be ready when you return.
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-outline-variant">
        {step > 1 ? (
          <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>← Back</Button>
        ) : (
          <div />
        )}
        {step < STEPS.length ? (
          <Button
            variant="secondary"
            onClick={() => {
              if (step === 2 && !learnerInfo.first_name) { setError("Please enter the learner's first name."); return; }
              if (step === 3 && !courseSelection.course_id) { setError("Please select a course."); return; }
              setError(null);
              setStep((s) => s + 1);
            }}
          >
            Continue →
          </Button>
        ) : (
          <Button variant="secondary" loading={loading} onClick={handleSubmit}>
            Submit Application
          </Button>
        )}
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="bg-brand-blue py-10 relative overflow-hidden">
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <Link href="/online-class" className="inline-flex items-center gap-1.5 text-white/60 hover:text-white text-sm mb-4 transition-colors">← Online Class</Link>
          <h1 className="font-display font-black text-3xl md:text-4xl text-white mb-2">Register for a Class</h1>
          <p className="text-white/70 text-base">Complete this short form — takes about 3 minutes.</p>
        </div>
      </div>
      <div className="max-w-[700px] mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl border border-outline-variant shadow-sm p-6 md:p-8">
          <Suspense fallback={<div className="animate-pulse h-40 bg-surface-container-low rounded-xl" />}>
            <RegistrationForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
