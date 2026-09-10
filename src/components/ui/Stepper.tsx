"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface StepperStep {
  id: string | number;
  label: string;
  description?: string;
}

interface StepperProps {
  steps: StepperStep[];
  currentStep: number; // 1-indexed
  className?: string;
}

export function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <nav aria-label="Form progress" className={cn("w-full", className)}>
      {/* Mobile: compact step indicator */}
      <div className="flex items-center justify-between md:hidden mb-2">
        <span className="text-sm font-semibold text-brand-blue">
          Step {currentStep} of {steps.length}
        </span>
        <span className="text-xs text-on-surface-variant">
          {steps[currentStep - 1]?.label}
        </span>
      </div>
      <div className="w-full bg-surface-container-high rounded-full h-1.5 md:hidden mb-6">
        <div
          className="bg-brand-blue h-1.5 rounded-full transition-all duration-500"
          style={{ width: `${(currentStep / steps.length) * 100}%` }}
        />
      </div>

      {/* Desktop: full step list */}
      <ol className="hidden md:flex items-center w-full">
        {steps.map((step, index) => {
          const stepNum = index + 1;
          const isCompleted = stepNum < currentStep;
          const isActive = stepNum === currentStep;
          const isUpcoming = stepNum > currentStep;
          const isLast = index === steps.length - 1;

          return (
            <li
              key={step.id}
              className={cn(
                "flex items-center",
                !isLast && "flex-1"
              )}
            >
              {/* Step circle */}
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 border-2",
                    isCompleted && "bg-brand-blue border-brand-blue text-white",
                    isActive && "bg-white border-brand-blue text-brand-blue shadow-md",
                    isUpcoming && "bg-white border-outline text-on-surface-variant"
                  )}
                >
                  {isCompleted ? <Check size={16} /> : <span>{stepNum}</span>}
                </div>
                <span
                  className={cn(
                    "mt-1.5 text-[11px] font-semibold text-center max-w-[80px] leading-tight",
                    isActive ? "text-brand-blue" : "text-on-surface-variant"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {/* Connector line */}
              {!isLast && (
                <div
                  className={cn(
                    "flex-1 h-0.5 mx-2 transition-all duration-500",
                    isCompleted ? "bg-brand-blue" : "bg-outline-variant"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
