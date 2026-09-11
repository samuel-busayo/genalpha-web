"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, LogIn, Sparkles, ArrowRight, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? "/portal";
  const isOnlineClassContext =
    redirectTo.includes("online-class") || searchParams.get("from") === "online-class";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      if (data.user) {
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

        const targetDestination =
          redirectTo !== "/portal" ? redirectTo : rolePortal[role] ?? "/portal";
        router.push(targetDestination);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Login failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
      },
    });
  };

  const registerHref = `/register?redirectTo=${encodeURIComponent(redirectTo)}${
    isOnlineClassContext ? "&from=online-class" : ""
  }`;

  return (
    <div className="w-full max-w-[480px]">
      <div className="bg-white rounded-3xl shadow-xl border border-outline-variant p-6 sm:p-9">
        {/* Header Badge & Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/20 border border-secondary-container/40 text-brand-blue text-[10px] font-black uppercase tracking-wider mb-3">
            <Sparkles size={11} className="text-brand-blue" />
            <span>GenAlpha Online Class & Portal</span>
          </div>

          <div className="w-12 h-12 bg-brand-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
            <LogIn size={22} className="text-brand-blue" />
          </div>

          <h1 className="font-display font-black text-2xl sm:text-3xl text-brand-blue">
            Welcome Back
          </h1>
          <p className="text-on-surface-variant text-xs sm:text-sm mt-1">
            Sign in to access your live classes, schedule & portal
          </p>
        </div>

        {/* Online Class Direct Enrollment Callout Banner */}
        <div className="mb-6 p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
              <BookOpen size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-brand-blue truncate">Applying for a course?</p>
              <p className="text-[11px] text-on-surface-variant/80 truncate">Book your free KYI test-drive</p>
            </div>
          </div>
          <Link
            href="/online-class/register"
            className="px-3 py-1.5 bg-brand-blue text-white rounded-xl text-xs font-bold hover:scale-105 active:scale-95 transition-all shrink-0 inline-flex items-center gap-1"
          >
            <span>Apply</span>
            <ArrowRight size={12} />
          </Link>
        </div>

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

        {/* Google OAuth Login */}
        <button
          onClick={handleGoogleLogin}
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
          <span>Continue with Google</span>
        </button>

        <div className="relative mb-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-outline-variant" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-3 text-xs text-on-surface-variant">or sign in with email</span>
          </div>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            id="email"
            type="email"
            label="Email address"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftIcon={<Mail size={16} />}
            required
            autoComplete="email"
          />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            label="Password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            leftIcon={<Lock size={16} />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="text-on-surface-variant hover:text-brand-blue transition-colors cursor-pointer"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
            required
            autoComplete="current-password"
          />

          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-xs text-brand-blue hover:underline font-medium"
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            variant="secondary"
            size="lg"
            loading={loading}
            className="w-full font-display font-black text-sm h-12 shadow-md hover:shadow-lg"
          >
            Sign In to Online Class
          </Button>
        </form>

        {/* Switch to Register */}
        <div className="text-center text-xs sm:text-sm text-on-surface-variant mt-6 pt-4 border-t border-outline-variant/60">
          <span>Don&apos;t have an account? </span>
          <Link
            href={registerHref}
            className="text-brand-blue font-bold hover:underline inline-flex items-center gap-0.5"
          >
            <span>Register for Online Class</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[480px]">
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
      <LoginForm />
    </Suspense>
  );
}
