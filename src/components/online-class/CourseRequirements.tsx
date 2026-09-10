"use client";

import { cn } from "@/lib/utils";
import { CheckCircle, Circle } from "lucide-react";

interface Requirement {
  id: string;
  requirement: string;
  is_optional: boolean;
  sort_order: number;
}

export function CourseRequirements({ requirements }: { requirements: Requirement[] }) {
  const sorted = [...requirements].sort((a, b) => a.sort_order - b.sort_order);
  const required = sorted.filter((r) => !r.is_optional);
  const optional = sorted.filter((r) => r.is_optional);

  return (
    <div className="bg-surface-container-low rounded-2xl p-5 space-y-4">
      {required.length > 0 && (
        <div className="space-y-2">
          {required.map((req) => (
            <div key={req.id} className="flex items-start gap-3">
              <CheckCircle size={18} className="text-brand-blue shrink-0 mt-0.5" />
              <p className="text-sm text-on-surface">{req.requirement}</p>
            </div>
          ))}
        </div>
      )}
      {optional.length > 0 && (
        <>
          {required.length > 0 && <div className="border-t border-outline-variant" />}
          <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Optional</p>
          <div className="space-y-2">
            {optional.map((req) => (
              <div key={req.id} className="flex items-start gap-3">
                <Circle size={18} className="text-on-surface-variant/50 shrink-0 mt-0.5" />
                <p className="text-sm text-on-surface-variant">{req.requirement}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
