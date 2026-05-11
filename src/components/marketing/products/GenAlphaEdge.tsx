"use client";

import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { Send, Zap, Share2 } from "lucide-react";

const EDGES = [
  {
    title: "Instant Deployment",
    desc: "No waiting for weeks. Register and start using your portal immediately.",
    icon: Send
  },
  {
    title: "Hybrid Technology",
    desc: "Our apps are engineered to survive poor network conditions with offline sync.",
    icon: Zap
  },
  {
    title: "Unified Data",
    desc: "All our apps talk to each other. Your attendance feeds your results instantly.",
    icon: Share2
  }
];

export function GenAlphaEdge() {
  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-[10px] md:text-xs font-black text-brand-blue/60 uppercase tracking-[0.4em] mb-2">
            Why Our Software?
          </h2>
          <h3 className="font-display text-3xl md:text-4xl font-black text-brand-blue tracking-tight">
            The GenAlpha <span className="text-secondary-container">Edge.</span>
          </h3>
        </div>

        <div className="bg-brand-blue rounded-[2.5rem] p-4 md:p-6 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {EDGES.map((edge, i) => (
              <MotionDiv
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 md:p-12 space-y-6 group hover:bg-white/5 transition-colors duration-500"
              >
                <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center text-brand-blue shadow-lg shadow-secondary-container/20 group-hover:scale-110 transition-transform">
                  <edge.icon className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <h4 className="font-display text-xl font-black text-white group-hover:text-secondary-container transition-colors">
                    {edge.title}
                  </h4>
                  <p className="text-white/40 text-sm font-medium leading-relaxed">
                    {edge.desc}
                  </p>
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
