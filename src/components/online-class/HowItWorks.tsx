"use client";

import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { Compass, ClipboardCheck, UserCheck, Video, Laptop, Award, ArrowRight } from "lucide-react";
import { motion, Variants } from "framer-motion";
import Link from "next/link";

const STEPS = [
  {
    title: "Discover",
    label: "01",
    desc: "Explore our rich course catalogue — from Frontend Web Development and Python to Robotics, AI, Game Design, and more. Find what inspires you and review what you will build.",
    accent: "bg-secondary-container",
    hoverBg: "group-hover:bg-brand-blue",
    badge: "bg-secondary-container/20 border-secondary-container/30",
    textDefault: "text-brand-blue",
    textHover: "group-hover:text-white",
    descDefault: "text-on-background/65",
    descHover: "group-hover:text-white/85",
    icon: Compass,
    iconColor: "text-brand-blue",
    iconHover: "group-hover:text-secondary-container",
    iconBg: "border-brand-blue/10 bg-[#F8F9FA]",
    iconBgHover: "group-hover:bg-white/10"
  },
  {
    title: "Register",
    label: "02",
    desc: "Complete our quick 5-step registration. Choose whether you're enrolling for yourself or a child, select your learning goals, and specify your preferred weekly schedule and timezone.",
    accent: "bg-brand-blue",
    hoverBg: "group-hover:bg-secondary-container",
    badge: "bg-brand-blue/15 border-brand-blue/20",
    textDefault: "text-brand-blue",
    textHover: "group-hover:text-brand-blue",
    descDefault: "text-on-background/65",
    descHover: "group-hover:text-brand-blue/90",
    icon: ClipboardCheck,
    iconColor: "text-brand-blue",
    iconHover: "group-hover:text-brand-blue",
    iconBg: "border-brand-blue/15 bg-brand-blue/5",
    iconBgHover: "group-hover:bg-brand-blue/10"
  },
  {
    title: "Get Matched",
    label: "03",
    desc: "Our academic coordination team reviews your application profile and pairs you with a thoroughly vetted, passionate tech instructor whose teaching style fits your learning pace.",
    accent: "bg-secondary-container",
    hoverBg: "group-hover:bg-brand-blue",
    badge: "bg-secondary-container/20 border-secondary-container/30",
    textDefault: "text-brand-blue",
    textHover: "group-hover:text-white",
    descDefault: "text-on-background/65",
    descHover: "group-hover:text-white/85",
    icon: UserCheck,
    iconColor: "text-brand-blue",
    iconHover: "group-hover:text-secondary-container",
    iconBg: "border-brand-blue/10 bg-[#F8F9FA]",
    iconBgHover: "group-hover:bg-white/10"
  },
  {
    title: "Meet Instructor",
    label: "04",
    desc: "Attend a free Know Your Instructor (KYI) video session. Meet your mentor face-to-face, discuss goals, ask questions, and test your setup before any classes officially begin.",
    accent: "bg-brand-blue",
    hoverBg: "group-hover:bg-secondary-container",
    badge: "bg-brand-blue/15 border-brand-blue/20",
    textDefault: "text-brand-blue",
    textHover: "group-hover:text-brand-blue",
    descDefault: "text-on-background/65",
    descHover: "group-hover:text-brand-blue/90",
    icon: Video,
    iconColor: "text-brand-blue",
    iconHover: "group-hover:text-brand-blue",
    iconBg: "border-brand-blue/15 bg-brand-blue/5",
    iconBgHover: "group-hover:bg-brand-blue/10"
  },
  {
    title: "Learn Live",
    label: "05",
    desc: "Attend interactive live classes on your preferred weekly schedule. Write real code, solve practical challenges, submit weekly assignments, and track your continuous progress.",
    accent: "bg-secondary-container",
    hoverBg: "group-hover:bg-brand-blue",
    badge: "bg-secondary-container/20 border-secondary-container/30",
    textDefault: "text-brand-blue",
    textHover: "group-hover:text-white",
    descDefault: "text-on-background/65",
    descHover: "group-hover:text-white/85",
    icon: Laptop,
    iconColor: "text-brand-blue",
    iconHover: "group-hover:text-secondary-container",
    iconBg: "border-brand-blue/10 bg-[#F8F9FA]",
    iconBgHover: "group-hover:bg-white/10"
  },
  {
    title: "Get Certified",
    label: "06",
    desc: "Complete your capstone project, earn digital skill badges, and receive a verified GenAlpha certificate with a unique QR code you can proudly share with schools and employers.",
    accent: "bg-brand-blue",
    hoverBg: "group-hover:bg-secondary-container",
    badge: "bg-brand-blue/15 border-brand-blue/20",
    textDefault: "text-brand-blue",
    textHover: "group-hover:text-brand-blue",
    descDefault: "text-on-background/65",
    descHover: "group-hover:text-brand-blue/90",
    icon: Award,
    iconColor: "text-brand-blue",
    iconHover: "group-hover:text-brand-blue",
    iconBg: "border-brand-blue/15 bg-brand-blue/5",
    iconBgHover: "group-hover:bg-brand-blue/10"
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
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
      duration: 0.35,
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
      transition={{ staggerChildren: 0.03, delayChildren: delay + 0.2 }}
      className={`text-on-background/65 text-xs md:text-[13px] leading-relaxed font-medium flex flex-wrap justify-center gap-x-1 transition-colors duration-500 ${hoverColor}`}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={wordVariants} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-[#F3F4F6] relative overflow-hidden border-b border-black/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
        
        {/* Section Header matching Vision & Mission Ecosystem Standard */}
        <MotionDiv
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-display text-[10px] md:text-xs font-black text-brand-blue/60 uppercase tracking-[0.4em] mb-2 font-label-caps">
            HOW IT WORKS
          </h2>
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-10 h-1 bg-secondary-container rounded-full" />
            <div className="w-6 h-1 bg-brand-blue rounded-full" />
            <div className="w-10 h-1 bg-secondary-container rounded-full" />
          </div>
          <h3 className="font-display font-black text-3xl md:text-5xl text-brand-blue leading-tight mb-3">
            From Discovery to Certification
          </h3>
          <p className="text-on-background/65 text-sm md:text-base font-medium max-w-[760px] mx-auto leading-relaxed">
            A clear, supported learning journey designed to take you from your very first click to earning a verified tech credential.
          </p>
        </MotionDiv>

        {/* 6 Reveal Cards in 3-Column Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 items-start max-w-7xl mx-auto mb-16"
        >
          {STEPS.map((item, idx) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              whileHover={{ scale: 1.04, y: -6 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="relative w-full max-w-[360px] mx-auto group cursor-default"
            >
              {/* Back-card colored shadow accent */}
              <div className={`absolute inset-x-[-6px] bottom-[-10px] top-[45%] ${item.accent} rounded-[2rem] shadow-xl transition-all duration-500 group-hover:translate-y-2`} />
              
              {/* Front card with interactive background transition */}
              <div className={`relative bg-white ${item.hoverBg} rounded-[2rem] p-6 md:p-8 shadow-2xl flex flex-col items-center text-center space-y-4 z-10 border border-black/5 min-h-[350px] md:min-h-[370px] justify-center transition-all duration-500`}>
                <div className={`w-14 h-14 rounded-full bg-[#F8F9FA] ${item.iconBgHover} flex items-center justify-center border ${item.iconBg} transition-all duration-500 shadow-sm`}>
                  <item.icon className={`w-7 h-7 ${item.iconColor} ${item.iconHover} transition-all duration-500 group-hover:scale-110`} />
                </div>
                <h4 className={`font-display text-xl font-black ${item.textDefault} ${item.textHover} uppercase tracking-tight transition-colors duration-500`}>
                  {item.title}
                </h4>
                <TypewriterText text={item.desc} delay={idx * 0.15} hoverColor={item.descHover} />
              </div>

              {/* Bottom pill badge showing step number */}
              <div className={`absolute left-1/2 -translate-x-1/2 bottom-[-6px] z-20 px-6 py-1.5 ${item.badge} backdrop-blur-md rounded-full transition-all duration-300 group-hover:opacity-0 shadow-sm`}>
                <span className={`font-display text-xs font-black ${item.textDefault} uppercase tracking-widest`}>
                  Step {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Action CTAs */}
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Link
            href="/online-class/courses"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary-container text-brand-blue font-display font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-secondary-container/20"
          >
            Explore Courses
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/online-class/register"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-blue text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl hover:bg-brand-blue/90 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-blue/20"
          >
            Register for Classes
          </Link>
        </MotionDiv>

      </div>
    </section>
  );
}
