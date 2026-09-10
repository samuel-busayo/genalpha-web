"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CourseCard } from "./CourseCard";
import type { Course } from "@/types/database";

export function FeaturedCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/courses?featured=true")
      .then((r) => r.json())
      .then(({ data }) => {
        setCourses(data ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-surface-container-low rounded-2xl h-72 animate-pulse" />
        ))}
      </div>
    );
  }

  if (!courses.length) {
    return (
      <p className="text-center text-on-surface-variant py-12">
        No courses available yet. Check back soon!
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course, i) => (
        <CourseCard key={course.id} course={course} index={i} />
      ))}
    </div>
  );
}
