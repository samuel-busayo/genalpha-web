"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { MousePointerClick, BarChart3, Clock } from "lucide-react";

export function AttendanceSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
        <div className="bg-brand-blue rounded-[3rem] p-12 md:p-20 overflow-hidden relative group">
          {/* Decorative background circle */}
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary-container/5 rounded-full blur-[80px]" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            
            {/* Visual: Mobile Mockup */}
            <MotionDiv
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square md:aspect-video lg:aspect-square flex items-center justify-center"
            >
              <div className="relative w-64 md:w-80 h-full rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border-[8px] border-white/10">
                <Image
                  src="/images/attendance_app.png"
                  alt="Attendance App Mockup on Smartphone"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>
              {/* Floating element 1: Instant Tap */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 -left-10 md:left-0 bg-white p-4 rounded-2xl shadow-2xl flex items-center gap-3"
              >
                <div className="p-2 rounded-xl bg-secondary-container text-brand-blue">
                  <MousePointerClick className="w-5 h-5" />
                </div>
                <span className="font-display font-black text-brand-blue text-sm uppercase">Instant Tap</span>
              </motion.div>
            </MotionDiv>

            {/* Content Area */}
            <div className="text-white space-y-10">
              <div className="space-y-4">
                <span className="font-display text-xs font-black text-secondary-container uppercase tracking-[0.4em]">
                  Operational Excellence
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                  Smart Attendance Tracking.
                </h2>
                <p className="text-white/60 text-lg font-medium leading-relaxed max-w-xl">
                  Move away from paper registers. Track student and teacher attendance with a simple tap on a smartphone or tablet.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-secondary-container">
                    <BarChart3 className="w-6 h-6" />
                    <h4 className="font-display font-black text-white">Real-time Reports</h4>
                  </div>
                  <p className="text-white/40 text-sm">
                    Get instant data on punctuality and attendance trends school-wide.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-secondary-container">
                    <Clock className="w-6 h-6" />
                    <h4 className="font-display font-black text-white">Admin Sync</h4>
                  </div>
                  <p className="text-white/40 text-sm">
                    Data is sent directly to the Admin dashboard for immediate action.
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <div className="inline-flex items-center gap-2 text-secondary-container font-display font-black text-sm tracking-widest uppercase">
                  <span className="w-8 h-[2px] bg-secondary-container"></span>
                  Efficiency by Design
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
