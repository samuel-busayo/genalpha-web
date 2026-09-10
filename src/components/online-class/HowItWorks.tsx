"use client";

import { MotionDiv } from "@/components/marketing/MotionWrapper";

const STEPS = [
  {
    number: "01",
    icon: "search",
    title: "Discover",
    desc: "Browse our course catalogue. Find what excites you and read what you'll learn.",
  },
  {
    number: "02",
    icon: "edit_note",
    title: "Register",
    desc: "Complete a short application. Tell us about the learner, their schedule, and goals.",
  },
  {
    number: "03",
    icon: "person_search",
    title: "Get Matched",
    desc: "Our admin team reviews your application and finds the best instructor for you.",
  },
  {
    number: "04",
    icon: "waving_hand",
    title: "Meet Your Instructor",
    desc: "A free KYI (Know Your Instructor) session. If you love them, you're in.",
  },
  {
    number: "05",
    icon: "school",
    title: "Learn Live",
    desc: "Attend live classes twice a week. Submit assignments. Track your progress.",
  },
  {
    number: "06",
    icon: "workspace_premium",
    title: "Get Certified",
    desc: "Complete your course and receive a verified GenAlpha certificate.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 max-w-3xl mx-auto"
        >
          <div className="inline-block bg-secondary-container/10 px-6 py-2 rounded-full mb-4 border border-secondary-container/20">
            <p className="text-brand-blue font-label-caps tracking-[0.3em] font-black uppercase text-[10px]">HOW IT WORKS</p>
          </div>
          <h2 className="font-display font-black text-3xl md:text-5xl text-brand-blue leading-tight mb-4">
            From Discovery to Certification
          </h2>
          <p className="text-on-surface-variant text-base md:text-lg">
            A clear, supported journey — every step of the way.
          </p>
        </MotionDiv>

        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[8.33%] right-[8.33%] h-px bg-outline-variant" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {STEPS.map((step, i) => (
              <MotionDiv
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center relative"
              >
                {/* Circle */}
                <div className="relative z-10 w-20 h-20 rounded-full bg-white border-2 border-outline-variant flex flex-col items-center justify-center shadow-sm mb-4 group hover:border-brand-blue hover:bg-brand-blue/5 transition-all duration-300">
                  <span className="material-symbols-outlined text-[28px] text-brand-blue">{step.icon}</span>
                </div>
                <span className="text-[10px] font-black text-secondary-container bg-brand-blue px-2.5 py-0.5 rounded-full mb-2">
                  {step.number}
                </span>
                <h3 className="font-display font-bold text-sm text-brand-blue mb-1">{step.title}</h3>
                <p className="text-on-surface-variant text-xs leading-relaxed">{step.desc}</p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
