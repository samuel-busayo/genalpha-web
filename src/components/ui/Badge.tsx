"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "default" | "success" | "warning" | "danger" | "info" | "yellow";
  size?: "sm" | "md";
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = "default", size = "md", children, className }: BadgeProps) {
  const base = "inline-flex items-center font-semibold rounded-full";

  const variants = {
    default: "bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)]",
    success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border border-amber-200",
    danger: "bg-red-50 text-red-700 border border-red-200",
    info: "bg-blue-50 text-blue-700 border border-blue-200",
    yellow: "bg-[var(--color-brand-yellow)] text-[var(--color-brand-blue)]",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[10px] tracking-wide",
    md: "px-3 py-1 text-xs tracking-wide",
  };

  return (
    <span className={cn(base, variants[variant], sizes[size], className)}>
      {children}
    </span>
  );
}
