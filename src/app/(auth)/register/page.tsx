"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, User, Phone, Sparkles, BookOpen, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

type AccountType = "individual" | "parent";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? "/online-class/register?registered=1";
  const isOnlineClassContext =
    redirectTo.includes("online-class") || searchParams.get("from") === "online-class";

  const [accountType, setAccountType] = useState<AccountType>("individual");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleGoogleSignup = async () => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
        queryParams: {
          access_type: "offline",
          prompt: "consent",
        },
      },
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: {
            first_name: form.firstName,
            last_name: form.lastName,
            display_name: `${form.firstName} ${form.lastName}`,
          },
        },
      });

      if (signUpError) throw signUpError;

      if (data.user) {
        // Set the role based on account type
        const role = accountType === "parent" ? "PARENT" : "INDIVIDUAL";
        await supabase
          .from("profiles")
          .update({ role, phone: form.phone })
          .eq("id", data.user.id);

        // If parent, create parent_profile
        if (accountType === "parent") {
          await supabase
            .from("parent_profiles")
            .insert({ user_id: data.user.id });
        }

        // Redirect to target destination (e.g. /online-class/register)
        router.push(redirectTo);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Registration failed.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const loginHref = `/login?redirectTo=${encodeURIComponent(redirectTo)}${
    isOnlineClassContext ? "&from=online-class" : ""
  }`;

  return (
    <div className="w-full max-w-[500px]">
      <div className="bg-white rounded-3xl shadow-xl border border-outline-variant p-6 sm:p-9">
        {/* Header Badge & Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/20 border border-secondary-container/40 text-brand-blue text-[10px] font-black uppercase tracking-wider mb-3">
            <Sparkles size={11} className="text-brand-blue" />
            <span>Join GenAlpha Online Class</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-brand-blue">
            Create Your Account
          </h1>
          <p className="text-on-surface-variant text-xs sm:text-sm mt-1">
            Sign up to access live courses, book free KYI sessions, and start learning
          </p>
        </div>

        {/* Course Catalogue Route Callout */}
        <div className="mb-6 p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
              <BookOpen size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-brand-blue truncate">Want to see all courses?</p>
              <p className="text-[11px] text-on-surface-variant/80 truncate">Explore curriculum & pricing</p>
            </div>
          </div>
          <Link
            href="/online-class"
            className="px-3 py-1.5 bg-brand-blue text-white rounded-xl text-xs font-bold hover:scale-105 active:scale-95 transition-all shrink-0 inline-flex items-center gap-1"
          >
            <span>Catalogue</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        {/* Account Type Toggle */}
        <div className="grid grid-cols-2 gap-2 mb-4 p-1 bg-surface-container rounded-2xl">
          {(["individual", "parent"] as AccountType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setAccountType(type)}
              className={cn(
                "py-2.5 px-3 rounded-xl text-xs sm:text-sm font-display font-bold transition-all duration-200 cursor-pointer",
                accountType === type
                  ? "bg-white text-brand-blue shadow-sm"
                  : "text-on-surface-variant hover:text-brand-blue"
              )}
            >
              {type === "individual" ? "For Myself (Learner)" : "For My Child (Parent)"}
            </button>
          ))}
        </div>

        <p className="text-[11px] text-on-surface-variant text-center mb-5 font-medium">
          {accountType === "individual"
            ? "👤 You'll take classes directly and build your personal portfolio."
            : "👨‍👧‍👦 You can enroll your children and track their learning progress."}
        </p>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-xs sm:text-sm mb-5 flex items-center gap-2">
            <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Google OAuth */}
        <button
          onClick={handleGoogleSignup}
          type="button"
          className="w-full flex items-center justify-center gap-3 h-11 rounded-xl border border-outline-variant hover:bg-surface-container-low transition-all text-xs sm:text-sm font-semibold text-on-surface mb-5 shadow-2xs hover:shadow-xs active:scale-[0.99] cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          <span>Sign up with Google</span>
        </button>

        <div className="relative mb-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-outline-variant" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-3 text-xs text-on-surface-variant">or register with email</span>
          </div>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              id="first-name"
              label="First name"
              placeholder="Ada"
              value={form.firstName}
              onChange={set("firstName")}
              leftIcon={<User size={16} />}
              required
            />
            <Input
              id="last-name"
              label="Last name"
              placeholder="Okafor"
              value={form.lastName}
              onChange={set("lastName")}
              required
            />
          </div>
          <Input
            id="email"
            type="email"
            label="Email address"
            placeholder="you@example.com"
            value={form.email}
            onChange={set("email")}
            leftIcon={<Mail size={16} />}
            required
            autoComplete="email"
          />
          <Input
            id="phone"
            type="tel"
            label="Phone number (WhatsApp preferred)"
            placeholder="+234 800 000 0000"
            value={form.phone}
            onChange={set("phone")}
            leftIcon={<Phone size={16} />}
          />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            label="Password"
            placeholder="Min. 8 characters"
            value={form.password}
            onChange={set("password")}
            leftIcon={<Lock size={16} />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
                className="text-on-surface-variant hover:text-brand-blue transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
            required
            minLength={8}
            autoComplete="new-password"
          />
          <Input
            id="confirm-password"
            type={showPassword ? "text" : "password"}
            label="Confirm password"
            placeholder="Repeat your password"
            value={form.confirmPassword}
            onChange={set("confirmPassword")}
            leftIcon={<Lock size={16} />}
            required
            autoComplete="new-password"
          />

          <p className="text-[11px] text-on-surface-variant leading-relaxed">
            By creating an account, you agree to GenAlpha&apos;s{" "}
            <Link href="/terms" className="text-brand-blue hover:underline font-semibold">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-brand-blue hover:underline font-semibold">
              Privacy Policy
            </Link>
            .
          </p>

          <Button
            type="submit"
            variant="secondary"
            size="lg"
            loading={loading}
            className="w-full font-display font-black text-sm h-12 shadow-md hover:shadow-lg"
          >
            Create Account & Continue
          </Button>
        </form>

        {/* Switch to Login */}
        <div className="text-center text-xs sm:text-sm text-on-surface-variant mt-6 pt-4 border-t border-outline-variant/60">
          <span>Already have an account? </span>
          <Link
            href={loginHref}
            className="text-brand-blue font-bold hover:underline inline-flex items-center gap-0.5"
          >
            <span>Sign in</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[500px]">
          <div className="bg-white rounded-3xl shadow-xl border border-outline-variant p-8 animate-pulse">
            <div className="h-6 bg-surface-container rounded-full w-1/2 mx-auto mb-4" />
            <div className="h-10 bg-surface-container rounded mb-2" />
            <div className="h-4 bg-surface-container rounded w-2/3 mx-auto mb-8" />
            <div className="space-y-4">
              <div className="h-11 bg-surface-container rounded-xl" />
              <div className="h-11 bg-surface-container rounded-xl" />
              <div className="h-11 bg-surface-container rounded-xl" />
            </div>
          </div>
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
