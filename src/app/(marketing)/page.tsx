import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/marketing/Hero";
import { OnlineClassAwarenessModal } from "@/components/marketing/OnlineClassAwarenessModal";
import { MotionSection, MotionDiv, MotionH2, MotionP, MotionPath } from "@/components/marketing/MotionWrapper";
import { Counter } from "@/components/marketing/Counter";

export const metadata: Metadata = {
  title: "GenAlpha EdTech | Powering Smart Schools in Nigeria",
  description:
    "We design and deploy intelligent digital ecosystems that transform traditional institutions into high-performance learning hubs. From automated management to AI-driven assessments.",
  alternates: {
    canonical: "/",
  },
};

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

export default function HomePage() {
  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden">
      <OnlineClassAwarenessModal />
      <Hero />

      {/* Section A: STEM, Robotics & ICT Training */}
      <section id="stem-labs" className="py-16 md:py-section-gap bg-[#F9FAFB] relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
          {/* 1. The Section Header */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16 max-w-4xl mx-auto"
          >
            <div className="inline-block bg-secondary-container/10 px-6 py-2 rounded-full mb-base border border-secondary-container/20">
              <p className="text-brand-blue font-label-caps tracking-[0.3em] font-black uppercase text-[10px]">PREMIUM ICT & STEM/ROBOTICS PARTNERSHIP</p>
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl text-brand-blue leading-tight mb-md">Transform Your School into a Hub of Innovation</h2>
            <p className="text-on-surface-variant text-base md:text-xl leading-relaxed font-medium">
              Move beyond theoretical computer studies. We deploy seasoned instructors and modern equipment to deliver 100% practical, project-based tech education that makes your school stand out to parents.
            </p>
          </MotionDiv>

          {/* 2. The Innovation Track (Consistent L-to-R Reveal) */}
          <div className="relative max-w-6xl mx-auto mb-20 md:mb-32 py-12 px-6 md:px-margin">
            {/* The Vertical Track Line (Shifted to Left-of-Center) */}
            <MotionDiv
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute left-6 md:left-[35%] top-0 w-1 bg-gradient-to-b from-secondary-container via-secondary-container/50 to-outline-variant"
            />

            <div className="space-y-20 md:space-y-32 relative z-10">
              {[
                {
                  icon: "rocket_launch",
                  title: "100% Practical & Project Based",
                  desc: "Students don't just take notes; they build. From assembling their first robot to coding functional websites, every lesson results in a tangible project they can showcase."
                },
                {
                  icon: "public",
                  title: "Aligned & Future-Ready Curriculum",
                  desc: "Our syllabus perfectly bridges the gap. We cover the required Ministry of Education curriculum while seamlessly integrating global, up-to-date technological innovations."
                },
                {
                  icon: "workspace_premium",
                  title: "Seasoned Tech Instructors",
                  desc: "Remove the stress of hiring specialized IT staff. We provide expert educators who know how to simplify complex tech concepts for young minds, ensuring excellent delivery every time."
                }
              ].map((item, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-[1fr_auto_1.5fr] items-start gap-8 md:gap-0">
                  {/* Left Side: Info Header (Downsized, No Icon) */}
                  <MotionDiv
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.8 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full pl-12 pr-6 md:pl-0 md:pr-12 flex md:justify-end items-start"
                  >
                    <div className="md:text-right pt-2">
                      <h3 className="font-display font-black text-h3 text-brand-blue leading-tight mb-2">{item.title}</h3>
                      <div className="w-12 h-1 bg-secondary-container md:ml-auto rounded-full" />
                    </div>
                  </MotionDiv>

                  {/* Center: Track Node & Connector Spark */}
                  <div className="relative flex flex-col items-start md:items-center pl-12 md:pl-0 w-12 md:w-24 h-full">
                    <MotionDiv
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: false }}
                      className="relative z-30 w-5 h-5 bg-secondary-container rounded-full ring-[10px] ring-secondary-container/10 shadow-[0_0_25px_rgba(255,215,0,0.5)] mt-6 -ml-11 md:ml-0"
                    />
                    {/* Horizontal Connector Line (Animated) */}
                    <MotionDiv
                      initial={{ width: 0, opacity: 0 }}
                      whileInView={{ width: "100%", opacity: 1 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="absolute top-8.5 left-1/2 h-0.5 bg-secondary-container hidden md:block origin-left z-20"
                    />
                  </div>

                  {/* Right Side: Full Details Reveal (Downsized) */}
                  <MotionDiv
                    initial={{ opacity: 0, x: 50, scale: 0.95 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full pl-12 pr-6 md:pr-0 md:pl-12"
                  >
                    <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-outline-variant shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 group relative overflow-hidden">
                      <p className="text-on-surface-variant text-sm leading-relaxed font-medium relative z-10">
                        {item.desc}
                      </p>
                    </div>
                  </MotionDiv>
                </div>
              ))}
            </div>
          </div>

          {/* 3. The Level Breakdown (Streamlined 3-Column Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 md:mb-24">
            {/* Panel A: Primary Section (ICT) */}
            <MotionDiv
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-[2rem] overflow-hidden border border-outline-variant shadow-sm group hover:shadow-xl transition-all"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="/images/pry_coding.webp"
                  alt="Young students in a modern ICT lab"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-brand-blue text-white px-3 py-1 rounded-full font-display text-[9px] font-black tracking-widest uppercase z-10">Primary Section</div>
              </div>
              <div className="p-6 space-y-4">
                <h4 className="font-display font-black text-xl text-brand-blue leading-tight">Foundational ICT/Coding Skills</h4>
                <ul className="space-y-2">
                  {[
                    "Introduction to Computer Systems.",
                    "Interactive Mouse & Typing Mastery.",
                    "Scratch Programming.",
                    "Basic Animation Programming.",
                    "And many more..."
                  ].map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-secondary-container text-lg font-black">check_circle</span>
                      <span className="text-on-surface-variant text-sm font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionDiv>

            {/* Panel B: Primary Section (STEM) */}
            <MotionDiv
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-white rounded-[2rem] overflow-hidden border border-outline-variant shadow-sm group hover:shadow-xl transition-all"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="/images/pry_robotics.webp"
                  alt="Students building and programming a robot"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-brand-blue text-white px-3 py-1 rounded-full font-display text-[9px] font-black tracking-widest uppercase z-10">Primary Section</div>
              </div>
              <div className="p-6 space-y-4">
                <h4 className="font-display font-black text-xl text-brand-blue leading-tight">Basic STEM/Robotics Skills</h4>
                <ul className="space-y-2">
                  {[
                    "Intro to Robotics & Automation.",
                    "Basic Arduino-based Projects.",
                    "Robots Programming Using Pictoblox.",
                    "LEGO Education & STEM Kits.",
                    "And many more..."
                  ].map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-secondary-container text-lg font-black">check_circle</span>
                      <span className="text-on-surface-variant text-sm font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionDiv>

            {/* Panel C: Secondary Section */}
            <MotionDiv
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-[2rem] overflow-hidden border border-outline-variant shadow-sm group hover:shadow-xl transition-all"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="/images/sec_coding.webp"
                  alt="Secondary school students coding"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-brand-blue text-white px-3 py-1 rounded-full font-display text-[9px] font-black tracking-widest uppercase z-10">Secondary Section</div>
              </div>
              <div className="p-6 space-y-4">
                <h4 className="font-display font-black text-xl text-brand-blue leading-tight">Beginner to Intermediate Level ICT/Coding Skills</h4>
                <ul className="space-y-2">
                  {[
                    "Digital Literacy Skills such as Microsoft Word, Spreadsheet, Powerpoints etc...",
                    "Typing Speed and Accuracy Skills",
                    "Web Development Coding Skills such as HTML, CSS, Javascript, Bootstrap, Github etc..",
                    "Graphic Design and Photo Manipulation Skills such as Use of Adobe Photoshop, Lightroom, Coreldraw, Canvas etc...",
                    "And many more..."
                  ].map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-secondary-container text-lg font-black">check_circle</span>
                      <span className="text-on-surface-variant text-sm font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionDiv>

            {/* Panel D: Secondary Section (STEM) */}
            <MotionDiv
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white rounded-[2rem] overflow-hidden border border-outline-variant shadow-sm group hover:shadow-xl transition-all"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="/images/sec_robotics.webp"
                  alt="Student working on an electronic development board"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-brand-blue text-white px-3 py-1 rounded-full font-display text-[9px] font-black tracking-widest uppercase z-10">Secondary Section</div>
              </div>
              <div className="p-6 space-y-4">
                <h4 className="font-display font-black text-xl text-brand-blue leading-tight">Basic to Intermediate STEM/Robotics Skills</h4>
                <ul className="space-y-2">
                  {[
                    "Arduino-Based Projects",
                    "ESP-32 Developemnt Board Based Projects.",
                    "Robotic Programming Using Arduino IDE",
                    "Programming with C++",
                    "IoT (Internet Of Things) and Embedded System based Projects.",
                    "And many more..."
                  ].map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-secondary-container text-lg font-black">check_circle</span>
                      <span className="text-on-surface-variant text-sm font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionDiv>

            {/* Panel E: Special Skills */}
            <MotionDiv
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-white rounded-[2rem] overflow-hidden border border-outline-variant shadow-sm group hover:shadow-xl transition-all"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="/images/digital_skills.webp"
                  alt="Photography and media production setup"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-brand-blue text-white px-3 py-1 rounded-full font-display text-[9px] font-black tracking-widest uppercase z-10">Special Skills</div>
              </div>
              <div className="p-6 space-y-4">
                <h4 className="font-display font-black text-xl text-brand-blue leading-tight">Media/Digital Skills Acquisition</h4>
                <ul className="space-y-2">
                  {[
                    "Design and Prints Of Flyers, Business Card etc..",
                    "T-Shirt using Screen Printint and DTF",
                    "Pictures Frames Making",
                    "Phtography, Videography and Basic Video Editing",
                    "And many more..."
                  ].map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-secondary-container text-lg font-black">check_circle</span>
                      <span className="text-on-surface-variant text-sm font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionDiv>

            {/* Panel F: Call to Action (Grid Fill) */}
            <MotionDiv
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="bg-white rounded-[2rem] overflow-hidden flex flex-col border border-outline-variant shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all group"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="/images/partner.webp"
                  alt="Partnership Handshake"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>
              <div className="p-8 flex flex-col items-center justify-center text-center space-y-6 flex-1">
                <div className="space-y-2">
                  <h4 className="font-display font-black text-2xl text-brand-blue leading-tight uppercase tracking-tight">Ready to Partner?</h4>
                </div>

                <p className="text-on-surface-variant text-sm font-medium leading-relaxed italic">
                  "Elevate your school's reputation with our premium tech ecosystem."
                </p>

                <Link href="/contact" className="w-full">
                  <button className="w-full py-4 bg-brand-blue text-white font-display text-sm rounded-xl shadow-lg hover:scale-105 active:scale-95 hover:shadow-brand-blue/30 transition-all font-black uppercase tracking-widest">
                    Request Proposal
                  </button>
                </Link>
              </div>
            </MotionDiv>
          </div>
        </div>
      </section>

      {/* Section B: The SchMgtPortal (Instant Deployment Showcase) */}
      <section className="bg-brand-blue pt-16 md:pt-section-gap pb-16 relative overflow-hidden">
        {/* Subtle glow effect */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,215,0,0.1)_0%,transparent_50%)]" />

        <div className="max-w-[1600px] mx-auto px-6 md:px-margin relative z-10">
          {/* 1. The Section Header & USP (Centered) */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 md:mb-24 max-w-5xl mx-auto space-y-xl"
          >
            <div className="space-y-md">
              <div className="inline-block bg-white/10 px-6 py-2 rounded-full border border-white/20 backdrop-blur-sm">
                <p className="text-secondary-container font-label-caps tracking-[0.1em] font-black uppercase text-[10px]">Get Started with SchMgtPortal (Powered by GenAlpha)</p>
              </div>
              <h2 className="font-display text-2xl md:text-5xl text-white leading-[1.1] font-black">
                Launch Your School&apos;s Personalized <br className="hidden md:block" /> Portal in Seconds. Literally.
              </h2>
              <p className="font-body-md text-white/70 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
                Say goodbye to technical stress and waiting weeks for developers. With <span className="text-secondary-container font-bold">SchMgtPortal</span>, your school gets its own dedicated domain and fully operational database the moment you register. Zero coding, zero delays; just instant administrative power.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 md:gap-8 pt-base justify-center">
              <Link href="https://schmgtportal.com" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <button className="w-full px-6 md:px-8 py-3 bg-secondary-container text-brand-blue font-display text-base rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all font-black uppercase tracking-widest border-2 border-secondary-container/50">
                  Get Onboard Now
                </button>
              </Link>
              <Link href="https://schmgtportal.com/demo" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <button className="w-full px-6 md:px-8 py-3 bg-white/5 backdrop-blur-xl border-2 border-white/20 text-white font-display text-base rounded-2xl transition-all hover:bg-white/15 hover:scale-105 font-black uppercase tracking-widest">
                  View Demo Portal
                </button>
              </Link>
            </div>
          </MotionDiv>

          {/* 4-step Graphic Visual (Staggered On-Scroll Reveal) */}
          <div className="max-w-[1600px] mx-auto mb-24 md:mb-40">
            <MotionDiv
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative px-4"
            >
              {[
                { step: "01", title: "Register", desc: "Enter your school details in 60 seconds.", icon: "app_registration" },
                { step: "02", title: "Auto-Provision", desc: "Our system builds your private database & cloud environment.", icon: "settings_suggest" },
                { step: "03", title: "Instant Domain", desc: "A dedicated URL is generated for your school instantly.", icon: "language" },
                { step: "04", title: "Live Dashboard", desc: "Access your admin portal and start managing immediately.", icon: "dashboard_customize" }
              ].map((item, i) => (
                <MotionDiv
                  key={i}
                  variants={itemVariants}
                  className="relative flex flex-col items-center text-center gap-6 p-6 md:p-8 rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:bg-white/15 hover:scale-[1.05] hover:z-10 group"
                >
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 bg-white/10 text-secondary-container transition-colors group-hover:bg-secondary-container group-hover:text-brand-blue">
                    <span className="material-symbols-outlined text-3xl font-black">{item.icon}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[10px] font-black tracking-widest uppercase text-white/40 transition-colors group-hover:text-secondary-container">STEP {item.step}</span>
                    </div>
                    <h4 className="font-display text-lg font-black text-white transition-colors">{item.title}</h4>
                    <p className="text-[13px] leading-relaxed text-white/60 transition-colors group-hover:text-white/90">{item.desc}</p>
                  </div>
                </MotionDiv>
              ))}
            </MotionDiv>
          </div>

          {/* 2. The "Full Control" Feature Grid */}
          <div className="space-y-12 md:space-y-16">
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center space-y-md"
            >
              <h3 className="font-display text-2xl md:text-3xl text-white font-black tracking-tight">Absolute Authority. Effortless School Governance.</h3>
              <div className="w-24 h-1.5 bg-secondary-container mx-auto rounded-full" />
            </MotionDiv>

            <div className="relative py-12">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10 md:gap-y-16 relative z-10">
                {[
                  { icon: "admin_panel_settings", title: "Complete Admin Authority", desc: "School Admin gets 100% full control over staff, student data, and portal configurations.", pathIndex: 0 },
                  { icon: "person_add", title: "Seamless Onboarding", desc: "Frictionless Student and Teacher registration processes to get your school online in record time.", pathIndex: 1 },
                  { icon: "calculate", title: "Smart Result Management", desc: "Eliminate errors. System automatically computes grades, positions, and cumulative averages.", pathIndex: 2 },
                  { icon: "description", title: "Instant Digital Reports", desc: "Generate standard digital report sheets instantly. Fully formatted and ready for high-quality printing.", pathIndex: 3 },
                  { icon: "family_restroom", title: "Parent/Student Access", desc: "Provide transparency. Secure login views to track academic reports, attendance, and fee status.", pathIndex: 4 },
                  { icon: "menu_book", title: "E-Learning Hub", desc: "Easy E-Note uploading for teachers and one-click downloading for students beyond the classroom.", pathIndex: 5 }
                ].map((feature, i) => (
                  <MotionDiv
                    key={i}
                    initial={{ opacity: 0, scale: 0.5, y: 50 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 1.2, delay: feature.pathIndex * 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="relative group text-center"
                  >
                    <div className="flex flex-col items-center">
                      {/* Prominent Numbered Icon Container */}
                      <div className="relative mb-6 md:mb-8">
                        <div className="w-20 md:w-24 h-20 md:h-24 rounded-[2rem] bg-white/5 border-2 border-white/10 flex items-center justify-center shadow-2xl group-hover:border-secondary-container group-hover:bg-white/10 transition-all duration-700 relative z-10 overflow-hidden">
                          {/* Inner Shine Effect */}
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                          <span className="material-symbols-outlined text-4xl md:text-5xl text-white group-hover:text-secondary-container font-black transition-colors">{feature.icon}</span>
                        </div>
                        {/* Enlarged Step Number Badge */}
                        <div className="absolute -top-3 -right-3 w-8 md:w-10 h-8 md:h-10 rounded-full bg-secondary-container text-brand-blue flex items-center justify-center text-[10px] md:text-xs font-black shadow-xl z-20 border-4 border-brand-blue animate-bounce-subtle">
                          {feature.pathIndex + 1}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-3 max-w-[240px]">
                        <h4 className="font-display text-lg text-white font-black leading-tight group-hover:text-secondary-container transition-colors duration-500">{feature.title}</h4>
                        <p className="text-white/60 text-[13px] leading-relaxed font-medium group-hover:text-white/90 transition-colors">{feature.desc}</p>
                      </div>
                    </div>
                  </MotionDiv>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section C: The Built-in CBT Engine */}
      <section className="bg-surface-container pt-16 pb-16 md:pb-section-gap relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 md:px-margin relative z-10">
          <div className="">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              <MotionDiv
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-xl order-2 lg:order-1"
              >
                <div className="space-y-md text-left">
                  <h3 className="font-display text-2xl md:text-4xl text-brand-blue font-black leading-tight">The CBT Powerhouse. <br className="hidden md:block" /> Standalone Speed. <br /> Portal Precision.</h3>
                  <p className="text-base md:text-lg text-on-surface-variant leading-relaxed font-medium">
                    Experience a revolutionary exam workflow. While you <span className="text-brand-blue font-bold">create and manage exams</span> within the SchMgtPortal, students use a dedicated, standalone <span className="text-brand-blue font-bold">CBT Exam App</span> for a distraction-free, high-performance testing environment.
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-2">
                    <h4 className="font-display text-lg md:text-xl text-brand-blue font-black mb-1 tracking-tight text-left">Frictionless Student Sync</h4>
                    <p className="text-on-surface-variant text-sm md:text-base text-left">Students simply log in with their Portal ID to the CBT App, sync available exams, and begin instantly online or offline.</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-display text-lg md:text-xl text-brand-blue font-black mb-1 tracking-tight text-left">Unified Score Visibility</h4>
                    <p className="text-on-surface-variant text-sm md:text-base text-left">Scores sync instantly back to the Portal. Teachers download reports while students view results on both the CBT App and their Dashboard.</p>
                  </div>
                </div>
              </MotionDiv>

              {/* Hybrid/Offline Callout Visual Panel (Unified Card) */}
              <div className="order-1 lg:order-2">
                <MotionDiv
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-[2.5rem] border border-outline-variant shadow-xl overflow-hidden group"
                >
                  {/* Video Section (Top) */}
                  <div className="relative aspect-video overflow-hidden border-b border-outline-variant/50">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    >
                      <source src="/videos/cbt-app.mp4" type="video/mp4" />
                    </video>

                    <div className="absolute bottom-3 right-3 z-20">
                      <div className="px-2.5 py-1 bg-brand-blue/90 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-1.5 shadow-2xl">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary-container animate-pulse" />
                        <span className="text-[7px] font-black text-white uppercase tracking-wider">CBT App Live Demo</span>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                  </div>

                  {/* Details Section (Bottom) */}
                  <div className="p-6 md:p-10 space-y-8">

                    <div className="space-y-4">
                      <h4 className="font-display text-lg md:text-xl text-brand-blue font-black leading-tight tracking-tight">
                        Exams that survive poor networks.
                      </h4>
                      <p className="text-on-surface-variant text-sm md:text-base leading-relaxed font-medium">
                        Our CBT App uses Hybrid Sync Technology. The internet is only required to log in and submit. If the network drops mid-exam, the software caches everything locally. <span className="text-brand-blue font-bold">No freezing, no lost answers, no student panic.</span>
                      </p>
                    </div>

                  </div>
                </MotionDiv>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section D: Our Impact Across Nigeria */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-brand-blue text-white border-t border-white/5">
        <div className="absolute inset-0 opacity-25 pointer-events-none [mask-image:radial-gradient(circle_at_center,white,transparent_80%)]">
          <Image
            src="/images/nigeria-map-bg.webp"
            alt="Nigeria Digital Map"
            fill
            sizes="100vw"
            className="object-cover opacity-30 scale-105 mix-blend-overlay"
          />
        </div>

        <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-margin">
          <div className="text-center max-w-4xl mx-auto mb-10 md:mb-12 space-y-4">
            <MotionH2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-2xl md:text-5xl text-white leading-tight font-black px-4 md:px-0"
            >
              Driving Technological Excellence, <br className="hidden md:block" /> One School at a Time.
            </MotionH2>
            <MotionP
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/70 text-base md:text-xl leading-relaxed font-medium"
            >
              We aren&apos;t just building software; we are equipping the next generation of Nigerian innovators with the tools and skills they need to lead.
            </MotionP>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 lg:gap-8">
            {[
              { val: "15+", label: "Partner Schools", sub: "Trusted by private institutions for both STEM training and digital administration." },
              { val: "2,500+", label: "Students Empowered", sub: "From foundational logic to advanced robotics and coding mentorship." },
              { val: "03", label: "States Covered", sub: "Active operations and deployments across Lagos, Ogun, and Oyo states." },
              { val: "100%", label: "Project Completion", sub: "Every student finishes the term with a functional, physical, or digital project." }
            ].map((stat, i) => (
              <MotionDiv
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group text-center"
              >
                <div className="space-y-4">
                  <Counter
                    value={stat.val}
                    className="font-display text-3xl md:text-5xl font-black text-secondary-container leading-none block"
                  />
                  <div className="space-y-2">
                    <h3 className="text-sm md:text-base font-black text-white uppercase tracking-wider">{stat.label}</h3>
                    <p className="text-white/50 text-[10px] md:text-xs leading-relaxed font-medium max-w-[240px] mx-auto">{stat.sub}</p>
                  </div>
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Section E: Final Call to Action */}
      <section className="py-16 md:py-24 bg-[#F9FAFB]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
          <MotionDiv
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center space-y-12"
          >
            <div className="space-y-6 max-w-4xl">
              <h2 className="font-display text-2xl md:text-5xl text-brand-blue font-black leading-tight">
                Ready to Future-Proof <br className="hidden md:block" /> Your School?
              </h2>
              <p className="text-base md:text-xl text-on-surface-variant font-medium leading-relaxed">
                Whether you need a 10-second portal setup or a world-class Robotics curriculum, GenAlpha is your growth partner.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/contact" className="w-full sm:w-auto">
                <button className="w-full px-8 py-4 bg-brand-blue text-white font-display text-base font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-blue/20">
                  Request a Free Demo
                </button>
              </Link>
              <Link
                href="https://schmgtportal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <button className="w-full px-8 py-4 border-2 border-brand-blue/10 text-brand-blue font-display text-base font-black rounded-2xl hover:bg-brand-blue/5 transition-all">
                  Get Your SchMgtPortal
                </button>
              </Link>
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* Footer is already in layout.tsx */}
    </div>
  );
}
