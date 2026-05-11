"use client";

import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { Target, Lightbulb, ShieldCheck, Award, MapPin, Rocket } from "lucide-react";
import { motion, Variants } from "framer-motion";

const INFOGRAPHICS = [
  {
    title: "Vision",
    label: "01",
    desc: "To shape the future of education in Nigeria by empowering students and schools with transformative technology, future-ready digital skills, and innovative learning experiences that inspire creativity, innovation, and global relevance.",
    accent: "bg-secondary-container",
    hoverBg: "group-hover:bg-secondary-container",
    badge: "bg-secondary-container/20 border-secondary-container/30",
    textDefault: "text-brand-blue",
    textHover: "group-hover:text-brand-blue",
    descDefault: "text-on-background/60",
    descHover: "group-hover:text-brand-blue/80",
    icon: Lightbulb,
    iconColor: "text-secondary-container",
    iconHover: "group-hover:text-brand-blue",
    iconBg: "border-secondary-container/20",
    iconBgHover: "group-hover:bg-white/20"
  },
  {
    title: "Mission",
    label: "02",
    desc: "GenAlpha EdTech Solution Ltd is committed to equipping the next generation with practical STEM, robotics, ICT, and digital innovation skills through immersive, hands-on training and smart educational solutions. We partner with schools to create modern learning environments that prepare students to thrive, lead, and innovate in an ever-evolving technological world.",
    accent: "bg-brand-blue",
    hoverBg: "group-hover:bg-brand-blue",
    badge: "bg-brand-blue/20 border-brand-blue/30",
    textDefault: "text-brand-blue",
    textHover: "group-hover:text-white",
    descDefault: "text-on-background/60",
    descHover: "group-hover:text-white/80",
    icon: Target,
    iconColor: "text-brand-blue",
    iconHover: "group-hover:text-secondary-container",
    iconBg: "border-brand-blue/10",
    iconBgHover: "group-hover:bg-white/10"
  },
  {
    title: "Values",
    label: "03",
    desc: "At GenAlpha EdTech Solution Ltd, we are driven by innovation, excellence, integrity, collaboration, and a passion for practical learning. We believe in empowering students and educators with future-ready skills, fostering creativity and critical thinking, and building a culture of continuous growth that prepares the next generation to succeed in a technology-driven world.",
    accent: "bg-secondary-container",
    hoverBg: "group-hover:bg-secondary-container",
    badge: "bg-secondary-container/20 border-secondary-container/30",
    textDefault: "text-brand-blue",
    textHover: "group-hover:text-brand-blue",
    descDefault: "text-on-background/60",
    descHover: "group-hover:text-brand-blue/80",
    icon: ShieldCheck,
    iconColor: "text-secondary-container",
    iconHover: "group-hover:text-brand-blue",
    iconBg: "border-secondary-container/20",
    iconBgHover: "group-hover:bg-white/20"
  }
];

const CORE_VALUES = [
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
      staggerChildren: 0.5,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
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

const wordVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

function TypewriterText({ text, delay, hoverColor }: { text: string; delay: number; hoverColor: string }) {
  const words = text.split(" ");
  
  return (
    <motion.p 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.05, delayChildren: delay + 0.5 }}
      className={`text-on-background/60 text-[11px] md:text-xs leading-relaxed font-medium flex flex-wrap justify-center gap-x-1 transition-colors duration-500 ${hoverColor}`}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={wordVariants} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
}

export function VisionMission() {
  return (
    <section className="py-12 md:py-20 bg-[#F3F4F6] relative overflow-hidden border-b border-black/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
        
        {/* Section Header */}
        <MotionDiv
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="font-display text-[10px] md:text-xs font-black text-brand-blue/60 uppercase tracking-[0.4em] mb-2">
            Our Foundation & Values
          </h2>
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-10 h-1 bg-secondary-container rounded-full" />
            <div className="w-6 h-1 bg-brand-blue rounded-full" />
            <div className="w-10 h-1 bg-secondary-container rounded-full" />
          </div>
          <p className="text-on-background/40 text-[9px] md:text-[10px] font-bold uppercase tracking-widest">
            Building the Infrastructure for the Future
          </p>
        </MotionDiv>

        {/* 1. Foundation Infographics (Vision, Mission, Values) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 items-start max-w-7xl mx-auto mb-20 md:mb-32"
        >
          {INFOGRAPHICS.map((item, idx) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="relative w-full max-w-[340px] mx-auto group cursor-default"
            >
              <div className={`absolute inset-x-[-6px] bottom-[-12px] top-[45%] ${item.accent} rounded-[2rem] shadow-xl transition-all duration-500 group-hover:translate-y-2`} />
              <div className={`relative bg-white ${item.hoverBg} rounded-[2rem] p-6 md:p-8 shadow-2xl flex flex-col items-center text-center space-y-4 z-10 border border-black/5 min-h-[400px] md:min-h-[440px] justify-center transition-all duration-500`}>
                <div className={`w-12 h-12 rounded-full bg-[#F8F9FA] ${item.iconBgHover} flex items-center justify-center border ${item.iconBg} transition-all duration-500`}>
                  <item.icon className={`w-6 h-6 ${item.iconColor} ${item.iconHover} transition-all duration-500 group-hover:scale-110`} />
                </div>
                <h3 className={`font-display text-xl font-black ${item.textDefault} ${item.textHover} uppercase tracking-tight transition-colors duration-500`}>
                  {item.title}
                </h3>
                <TypewriterText text={item.desc} delay={idx * 0.5} hoverColor={item.descHover} />
              </div>
              <div className={`absolute left-1/2 -translate-x-1/2 bottom-[-6px] z-20 px-6 py-2 ${item.badge} backdrop-blur-md rounded-full transition-opacity duration-300 group-hover:opacity-0`}>
                <span className={`font-display text-sm font-black ${item.textDefault}`}>
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* 2. Core Values Feature Bar (Merged from Section 2) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
            {CORE_VALUES.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 + (idx * 0.1) }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="group relative"
              >
                <div className="relative p-[1px] rounded-xl overflow-hidden">
                  <div className="absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#CBD5E1_0%,#FACC15_50%,#CBD5E1_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 rounded-xl bg-secondary-container/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative bg-white rounded-xl p-6 flex flex-col items-center text-center space-y-4 transition-all duration-500 group-hover:bg-brand-blue shadow-sm group-hover:shadow-2xl group-hover:shadow-brand-blue/20">
                    <div className="w-10 h-10 rounded-xl bg-[#F8F9FA] group-hover:bg-white/10 border border-brand-blue/5 group-hover:border-white/20 flex items-center justify-center relative transition-all duration-500">
                       <value.icon className="w-4 h-4 text-brand-blue group-hover:text-secondary-container relative z-10 transition-all duration-500 group-hover:scale-110" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-[10px] md:text-[11px] font-black text-brand-blue group-hover:text-secondary-container uppercase tracking-widest transition-colors duration-500">
                        {value.title}
                      </h3>
                      <p className="text-on-background/60 group-hover:text-white/80 text-[10px] md:text-[11px] leading-relaxed max-w-[180px] mx-auto font-medium transition-colors duration-500">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
