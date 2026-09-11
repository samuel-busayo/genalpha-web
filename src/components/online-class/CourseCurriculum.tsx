"use client";

import { useState } from "react";
import { ChevronDown, BookOpen, Clock, Target, Wrench, Sparkles, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CourseHour } from "@/types/database";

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

interface CourseCurriculumProps {
  modules?: Module[];
  syllabusHours?: CourseHour[];
  extendIf?: string | null;
  recommendedHours?: number | null;
  minimumHours?: number | null;
}

export function CourseCurriculum({
  modules = [],
  syllabusHours = [],
  extendIf,
  recommendedHours,
  minimumHours,
}: CourseCurriculumProps) {
  const hasHours = syllabusHours && syllabusHours.length > 0;
  const hasModules = modules && modules.length > 0;

  const [activeTab, setActiveTab] = useState<"hours" | "modules">(
    hasHours ? "hours" : "modules"
  );

  // Expanded hours state (default to first 2 open)
  const [openHours, setOpenHours] = useState<number[]>(
    hasHours ? [syllabusHours[0]?.hour_number ?? 1] : []
  );

  // Expanded modules state
  const [openModuleIds, setOpenModuleIds] = useState<string[]>(
    hasModules ? [modules[0]?.id ?? ""] : []
  );

  const toggleHour = (hourNum: number) => {
    setOpenHours((prev) =>
      prev.includes(hourNum) ? prev.filter((h) => h !== hourNum) : [...prev, hourNum]
    );
  };

  const expandAllHours = () => {
    if (openHours.length === syllabusHours.length) {
      setOpenHours([]);
    } else {
      setOpenHours(syllabusHours.map((h) => h.hour_number));
    }
  };

  const toggleModule = (id: string) => {
    setOpenModuleIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const sortedModules = [...modules].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <div className="space-y-6">
      {/* Pacing & Transparency Bar */}
      {(recommendedHours || minimumHours) && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-surface-container-low border border-outline-variant/60">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
              <Clock size={16} />
            </span>
            <div>
              <p className="text-xs text-on-surface-variant font-medium">Instructional Pacing</p>
              <p className="text-sm font-bold text-brand-blue">
                {recommendedHours ? `${recommendedHours} Hours Recommended` : ""}{" "}
                {minimumHours ? (
                  <span className="text-xs font-normal text-on-surface-variant">
                    ({minimumHours} hrs minimum accelerated)
                  </span>
                ) : null}
              </p>
            </div>
          </div>

          {hasHours && hasModules && (
            <div className="inline-flex rounded-xl bg-surface-container p-1 border border-outline-variant/60">
              <button
                onClick={() => setActiveTab("hours")}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                  activeTab === "hours"
                    ? "bg-brand-blue text-white shadow-sm"
                    : "text-on-surface-variant hover:text-brand-blue"
                )}
              >
                <Clock size={12} />
                <span>Hour-by-Hour ({syllabusHours.length})</span>
              </button>
              <button
                onClick={() => setActiveTab("modules")}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5",
                  activeTab === "modules"
                    ? "bg-brand-blue text-white shadow-sm"
                    : "text-on-surface-variant hover:text-brand-blue"
                )}
              >
                <Layers size={12} />
                <span>Modules ({modules.length})</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* VIEW 1: Hour-by-Hour Breakdown */}
      {activeTab === "hours" && hasHours && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs text-on-surface-variant font-medium">
              Flexible teaching units with hands-on labs and tangible milestones
            </p>
            <button
              onClick={expandAllHours}
              className="text-xs text-brand-blue font-bold hover:underline transition-colors"
            >
              {openHours.length === syllabusHours.length ? "Collapse all" : "Expand all"}
            </button>
          </div>

          <div className="border border-outline-variant rounded-2xl divide-y divide-outline-variant overflow-hidden bg-white shadow-sm">
            {syllabusHours.map((hour) => {
              const isOpen = openHours.includes(hour.hour_number);

              return (
                <div key={hour.hour_number} className="transition-colors">
                  <button
                    onClick={() => toggleHour(hour.hour_number)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-surface-container-low/60 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-brand-blue/8 text-brand-blue flex items-center justify-center text-xs font-black shrink-0 border border-brand-blue/15">
                        {hour.hour_number}
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold text-brand-blue text-sm md:text-base leading-tight">
                          {hour.title}
                        </p>
                        <p className="text-[11px] text-on-surface-variant line-clamp-1 mt-0.5">
                          🎯 {hour.can_now}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      size={17}
                      className={cn(
                        "text-on-surface-variant shrink-0 transition-transform duration-300",
                        isOpen && "rotate-180 text-brand-blue"
                      )}
                    />
                  </button>

                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-300",
                      isOpen ? "max-h-[600px]" : "max-h-0"
                    )}
                  >
                    <div className="px-5 pb-5 pt-1 space-y-3 bg-surface-container-low/40 border-t border-outline-variant/40">
                      {/* Learn Block */}
                      <div className="flex items-start gap-2.5 text-xs md:text-sm">
                        <span className="inline-flex items-center gap-1 font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200 shrink-0 mt-0.5">
                          <BookOpen size={11} />
                          <span>Learn</span>
                        </span>
                        <p className="text-on-surface leading-relaxed">{hour.learn}</p>
                      </div>

                      {/* Do Block */}
                      <div className="flex items-start gap-2.5 text-xs md:text-sm">
                        <span className="inline-flex items-center gap-1 font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 shrink-0 mt-0.5">
                          <Wrench size={11} />
                          <span>Do</span>
                        </span>
                        <p className="text-on-surface leading-relaxed">{hour.do_activity}</p>
                      </div>

                      {/* Can Now Outcome */}
                      <div className="flex items-start gap-2.5 text-xs md:text-sm">
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 shrink-0 mt-0.5">
                          <Target size={11} />
                          <span>Can now</span>
                        </span>
                        <p className="text-on-surface font-medium leading-relaxed">{hour.can_now}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: Traditional Module Overview */}
      {(activeTab === "modules" || !hasHours) && hasModules && (
        <div className="border border-outline-variant rounded-2xl divide-y divide-outline-variant overflow-hidden bg-white shadow-sm">
          {sortedModules.map((mod, idx) => {
            const isOpen = openModuleIds.includes(mod.id);
            const lessons = [...(mod.course_lessons ?? [])].sort((a, b) => a.sort_order - b.sort_order);

            return (
              <div key={mod.id}>
                <button
                  onClick={() => toggleModule(mod.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-surface-container-low transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-brand-blue/8 text-brand-blue flex items-center justify-center text-xs font-black shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-brand-blue text-sm truncate">{mod.title}</p>
                      {lessons.length > 0 && (
                        <p className="text-xs text-on-surface-variant">
                          {lessons.length} lesson{lessons.length !== 1 ? "s" : ""}
                        </p>
                      )}
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={cn(
                      "text-on-surface-variant shrink-0 transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    isOpen ? "max-h-[800px]" : "max-h-0"
                  )}
                >
                  <div className="px-5 pb-4 space-y-2 bg-surface-container-low/50">
                    {mod.description && (
                      <p className="text-xs text-on-surface-variant py-2 border-b border-outline-variant/50">
                        {mod.description}
                      </p>
                    )}
                    {lessons.map((lesson) => (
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
      )}

      {/* ⏱ Extend If Guidance Banner */}
      {extendIf && (
        <div className="rounded-2xl p-5 bg-gradient-to-r from-amber-50/90 to-yellow-50/80 border border-amber-300/60 shadow-sm">
          <div className="flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-900 flex items-center justify-center shrink-0 mt-0.5">
              <Clock size={17} className="text-amber-700" />
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-xs md:text-sm text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                <span>Flexible Course Pacing & Extension Guidelines</span>
              </h4>
              <p className="text-xs md:text-sm text-amber-900 leading-relaxed font-medium">
                ⏱ <strong className="text-amber-950 font-bold">Extend if:</strong> {extendIf}
              </p>
              <p className="text-[11px] text-amber-800/80 pt-1">
                Hour blocks are modular teaching units. Sessions can be merged into 90–120 min deep-dives or split into shorter focused sessions for younger learners while preserving every learning outcome.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
