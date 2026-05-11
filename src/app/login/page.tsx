"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Mail, Lock, AlertCircle } from "lucide-react";
import type { Metadata } from "next";

import { Suspense } from "react";
import Image from "next/image";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/admin/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password. Please try again.");
      setLoading(false);
    } else {
      router.push(callbackUrl);
      router.refresh();
    }
  };

  return (
    <>
      {error && (
        <div className="flex items-center gap-2.5 bg-red-500/15 border border-red-400/30 rounded-lg px-4 py-3 text-red-300 text-sm animate-fade-in">
          <AlertCircle size={16} className="shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" id="admin-login-form">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="login-email" className="text-sm font-medium text-white/80">
            Email Address
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">
              <Mail size={16} />
            </span>
            <input
              id="login-email"
              name="email"
              type="email"
              placeholder="admin@genalpha.com"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
              className="w-full h-11 rounded-[var(--radius-md)] bg-white/10 border border-white/20 pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[var(--color-brand-yellow)]/60 focus:ring-2 focus:ring-[var(--color-brand-yellow)]/20 transition-all"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="login-password" className="text-sm font-medium text-white/80">
            Password
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">
              <Lock size={16} />
            </span>
            <input
              id="login-password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              className="w-full h-11 rounded-[var(--radius-md)] bg-white/10 border border-white/20 pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[var(--color-brand-yellow)]/60 focus:ring-2 focus:ring-[var(--color-brand-yellow)]/20 transition-all"
            />
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
          className="w-full mt-2"
          id="login-submit"
        >
          Sign In to Admin Portal
        </Button>
      </form>
    </>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center px-4">
      {/* Background orbs */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[var(--color-brand-yellow)]/8 blur-[80px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-blue-400/10 blur-[60px] pointer-events-none"
      />

      <div className="w-full max-w-md animate-fade-in-up relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4 animate-pulse-glow">
            <Image 
              src="/images/logo-square.webp" 
              alt="GenAlpha Logo" 
              width={56} 
              height={56} 
              className="w-14 h-14 object-contain rounded-2xl"
            />
          </div>
          <h1 className="text-2xl font-bold text-white font-display">Admin Portal</h1>
          <p className="text-white/50 text-sm mt-1">GenAlpha EdTech Solution Ltd</p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-8 flex flex-col gap-6">
          <div>
            <h2 className="text-lg font-semibold text-white font-display">Sign In</h2>
            <p className="text-sm text-white/50 mt-0.5">Access your admin dashboard</p>
          </div>

          <Suspense fallback={<div className="h-48 flex items-center justify-center"><div className="w-6 h-6 border-2 border-white/20 border-t-[var(--color-brand-yellow)] rounded-full animate-spin"></div></div>}>
            <LoginForm />
          </Suspense>
        </div>

        <p className="text-center text-xs text-white/30 mt-6">
          © {new Date().getFullYear()} GenAlpha EdTech Solution Ltd
        </p>
      </div>
    </div>
  );
}
