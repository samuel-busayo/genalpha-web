"use client";

import Link from "next/link";
import { MotionDiv } from "@/components/marketing/MotionWrapper";

export function ProductCTA() {
  return (
    <section className="py-24 md:py-32 bg-white text-center overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
        <MotionDiv
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto space-y-12"
        >
          <div className="space-y-4">
            <h2 className="font-display text-3xl md:text-4xl font-black text-brand-blue tracking-tight leading-tight">
              Want to see these tools <span className="text-brand-blue/20">in action?</span>
            </h2>
            <p className="text-on-background/60 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
              We would love to show you how SchMgtPortal and our apps can transform your school. 
              Schedule a personalized walkthrough with our team.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact">
              <button className="px-12 py-5 bg-brand-blue text-white font-display text-lg font-black rounded-2xl hover:scale-105 transition-all shadow-2xl shadow-brand-blue/20 uppercase tracking-widest">
                Book a Free Software Demo
              </button>
            </Link>
          </div>

          <div className="pt-8 flex justify-center items-center gap-8 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Subtle logos or icons could go here */}
             <div className="font-display font-black tracking-widest text-xs">TRUSTED BY INNOVATIVE SCHOOLS</div>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
