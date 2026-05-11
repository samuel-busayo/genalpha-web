"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, motion, animate, useMotionValue, useTransform } from "framer-motion";

interface CounterProps {
  value: string;
  className?: string;
}

export function Counter({ value, className }: CounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState("0");
  
  // Extract number and suffix (e.g., "15+", "2,500+", "100%")
  const numericPart = parseInt(value.replace(/[^0-9]/g, ""));
  const suffix = value.replace(/[0-9,]/g, "");
  const hasCommas = value.includes(",");

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, numericPart, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => {
          const val = Math.round(latest);
          setDisplayValue(hasCommas ? val.toLocaleString() : val.toString());
        }
      });
      return controls.stop;
    }
  }, [isInView, numericPart, hasCommas]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
      {suffix}
    </span>
  );
}
