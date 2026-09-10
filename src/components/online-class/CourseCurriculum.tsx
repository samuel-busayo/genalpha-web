"use client";

import { useState } from "react";
import { ChevronDown, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface Lesson {
  id: string;
  title: string;
  description?: string | null;
  sort_order: number;
  duration_mins?: number | null;
}

interface Module {
  id: string;
  title: string;
  description?: string | null;
  sort_order: number;
  course_lessons?: Lesson[];
}

export function CourseCurriculum({ modules }: { modules: Module[] }) {
  const [openIds, setOpenIds] = useState<string[]>([modules[0]?.id ?? ""]);

  const toggle = (id: string) => {
    setOpenIds((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);
  };

  const sorted = [...modules].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <div className="border border-outline-variant rounded-2xl divide-y divide-outline-variant overflow-hidden">
      {sorted.map((mod, idx) => {
        const isOpen = openIds.includes(mod.id);
        const lessons = [...(mod.course_lessons ?? [])].sort((a, b) => a.sort_order - b.sort_order);

        return (
          <div key={mod.id}>
            <button
              onClick={() => toggle(mod.id)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-surface-container-low transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-brand-blue/8 text-brand-blue flex items-center justify-center text-xs font-black shrink-0">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-brand-blue text-sm truncate">{mod.title}</p>
                  {lessons.length > 0 && (
                    <p className="text-xs text-on-surface-variant">{lessons.length} lesson{lessons.length !== 1 ? "s" : ""}</p>
                  )}
                </div>
              </div>
              <ChevronDown
                size={16}
                className={cn("text-on-surface-variant shrink-0 transition-transform duration-300", isOpen && "rotate-180")}
              />
            </button>
            <div className={cn("overflow-hidden transition-all duration-300", isOpen ? "max-h-[800px]" : "max-h-0")}>
              <div className="px-5 pb-4 space-y-2 bg-surface-container-low/50">
                {mod.description && (
                  <p className="text-xs text-on-surface-variant py-2 border-b border-outline-variant/50">{mod.description}</p>
                )}
                {lessons.map((lesson, li) => (
                  <div key={lesson.id} className="flex items-center gap-3 py-1.5">
                    <BookOpen size={13} className="text-on-surface-variant shrink-0" />
                    <p className="text-sm text-on-surface flex-1">{lesson.title}</p>
                    {lesson.duration_mins && (
                      <span className="text-xs text-on-surface-variant">{lesson.duration_mins}min</span>
                    )}
                  </div>
                ))}
                {lessons.length === 0 && (
                  <p className="text-xs text-on-surface-variant py-2">Lesson details coming soon.</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
