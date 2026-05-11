"use client";

import { Lightbulb, Award, MapPin, Rocket } from "lucide-react";
import { motion, Variants } from "framer-motion";

const VALUES = [
  {
    title: "Practical First",
    description: "We believe in learning by doing. Everything we build is focused on real-world projects.",
    icon: Lightbulb,
  },
  {
    title: "Expert Led",
    description: "A team of engineers and teachers solving the real problems schools face every day.",
    icon: Award,
  },
  {
    title: "Built for Nigeria",
    description: "Resilient tools made for our environment that fit perfectly in the Nigerian classroom.",
    icon: MapPin,
  },
  {
    title: "Future Focused",
    description: "Giving schools and students the skills and systems they need to lead in the years to come.",
    icon: Rocket,
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.35,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.0,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function CoreValues() {
  return (
    <section className="bg-[#F8F9FA] py-10 md:py-12 relative overflow-hidden border-y border-brand-blue/5">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl -mr-48 -mt-48 pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6"
        >
          {VALUES.map((value, idx) => (
            <motion.div
              key={value.title}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -8 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="group relative"
            >
              {/* Animated Glowing Outline Container */}
              <div className="relative p-[1px] rounded-xl overflow-hidden">
                {/* Rotating Gradient Border */}
                <div className="absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#CBD5E1_0%,#FACC15_50%,#CBD5E1_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Soft Pulse Glow */}
                <div className="absolute inset-0 rounded-xl bg-secondary-container/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Main Card Content - Defaults to White/Gray, transforms to Brand Blue on hover */}
                <div className="relative bg-white rounded-xl p-4 md:p-6 flex flex-col items-center text-center space-y-3 md:space-y-4 transition-all duration-500 group-hover:bg-brand-blue shadow-sm group-hover:shadow-2xl group-hover:shadow-brand-blue/20">
                  
                  {/* Badge Icon - Transitions from Blue on Gray to Yellow on Blue */}
                  <div className="w-12 h-12 rounded-xl bg-[#F8F9FA] group-hover:bg-white/10 border border-brand-blue/5 group-hover:border-white/20 flex items-center justify-center relative transition-all duration-500">
                     <value.icon className="w-5 h-5 text-brand-blue group-hover:text-secondary-container relative z-10 transition-all duration-500 group-hover:scale-110" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-[12px] md:text-xs font-black text-brand-blue group-hover:text-secondary-container uppercase tracking-widest transition-colors duration-500">
                      {value.title}
                    </h3>
                    <p className="text-on-background/60 group-hover:text-white/80 text-[11px] md:text-xs leading-relaxed max-w-[200px] mx-auto font-medium transition-colors duration-500">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
