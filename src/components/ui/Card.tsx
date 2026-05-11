import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  className?: string;
  children: React.ReactNode;
  padding?: "sm" | "md" | "lg" | "none";
}

export function Card({ className, children, padding = "md" }: CardProps) {
  const paddings = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };
  return (
    <div className={cn("card", paddings[padding], className)}>
      {children}
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: { value: string; up: boolean };
  className?: string;
}

export function StatCard({ label, value, icon, trend, className }: StatCardProps) {
  return (
    <Card className={cn("flex items-start justify-between gap-4", className)}>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-[var(--color-text-muted)]">{label}</p>
        <p className="text-3xl font-bold text-[var(--color-brand-blue)] font-display">
          {value}
        </p>
        {trend && (
          <p
            className={cn(
              "text-xs font-medium flex items-center gap-0.5",
              trend.up ? "text-[var(--color-success)]" : "text-[var(--color-error)]"
            )}
          >
            {trend.up ? "↑" : "↓"} {trend.value}
          </p>
        )}
      </div>
      {icon && (
        <div className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--color-brand-blue)]/8 flex items-center justify-center text-[var(--color-brand-blue)]">
          {icon}
        </div>
      )}
    </Card>
  );
}
