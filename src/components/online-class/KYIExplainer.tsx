"use client";

import { MotionDiv } from "@/components/marketing/MotionWrapper";

export function KYIExplainer() {
  return (
    <section id="kyi" className="py-16 md:py-24 bg-brand-blue relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-secondary-container/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <MotionDiv
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block bg-secondary-container/10 px-5 py-2 rounded-full mb-5 border border-secondary-container/20">
              <p className="text-secondary-container font-label-caps tracking-[0.3em] font-black uppercase text-[10px]">KNOW YOUR INSTRUCTOR</p>
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl text-white leading-tight mb-5">
              Meet Before You Commit. Always.
            </h2>
            <p className="text-white/75 text-base md:text-lg leading-relaxed mb-6">
              Every learner gets a free <strong className="text-white">KYI session</strong> — a short introductory meeting with their assigned instructor before classes begin.
            </p>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              If the chemistry is right, you proceed to enrollment. If not, you request another instructor — no questions asked. We&apos;re committed to finding the right fit.
            </p>
            <div className="space-y-3">
              {[
                "View your instructor's full profile, teaching style, and expertise",
                "Have a real conversation before committing",
                "Request a different instructor if needed — no pressure",
                "Only enroll when you&apos;re fully confident",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-secondary-container text-brand-blue flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[10px] font-black">✓</span>
                  </div>
                  <p className="text-white/80 text-sm" dangerouslySetInnerHTML={{ __html: point }} />
                </div>
              ))}
            </div>
          </MotionDiv>

          {/* Right: KYI card visual */}
          <MotionDiv
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-6 w-full max-w-sm">
              {/* Instructor card */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-secondary-container flex items-center justify-center font-black text-2xl text-brand-blue">
                  S
                </div>
                <div>
                  <p className="text-white font-bold">Samuel A.</p>
                  <p className="text-white/60 text-xs">Frontend & Python Instructor</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[1,2,3,4,5].map(s => (
                      <span key={s} className="text-secondary-container text-xs">★</span>
                    ))}
                    <span className="text-white/50 text-[11px] ml-1">5.0</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-5">
                {[
                  { label: "Expertise", value: "HTML, CSS, JS, Python" },
                  { label: "Experience", value: "4 years teaching" },
                  { label: "Style", value: "Project-based, interactive" },
                  { label: "Timezone", value: "WAT (Africa/Lagos)" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between text-xs">
                    <span className="text-white/50">{item.label}</span>
                    <span className="text-white font-medium">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="text-white/60 text-xs mb-3">KYI Session Status</p>
                <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3 py-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-emerald-300 text-xs font-semibold">Session Scheduled — Saturday, 10 AM</p>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button className="flex-1 py-2.5 bg-secondary-container text-brand-blue text-xs font-black rounded-xl">
                  ✓ Accept Instructor
                </button>
                <button className="flex-1 py-2.5 bg-white/5 text-white/70 text-xs font-medium rounded-xl border border-white/10">
                  ↻ Request Another
                </button>
              </div>
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
