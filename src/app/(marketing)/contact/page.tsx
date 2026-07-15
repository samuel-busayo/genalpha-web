"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { 
  Mail, 
  Phone, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  GraduationCap, 
  Users, 
  Handshake, 
  MessageSquare,
  Send
} from "lucide-react";
import { cn } from "@/lib/utils";

const ROUTING_CARDS = [
  {
    id: "school",
    icon: GraduationCap,
    title: "School Owners & Principals",
    action: "Request a School Portal Demo",
    context: "For SchMgtPortal, CBT, or starting STEM/Robotics and ICT Training for your Primary or Secondary students.",
    color: "bg-brand-blue",
    textColor: "text-white"
  },
  {
    id: "partner",
    icon: Handshake,
    title: "Partnership & Careers",
    action: "Collaborate with GenAlpha",
    context: "For government agencies, NGOs, or tech professionals looking to join.",
    color: "bg-[#F8F9FA]",
    textColor: "text-brand-blue"
  }
];

const CONTACT_DETAILS = [
  {
    icon: MessageSquare,
    label: "Call / WhatsApp",
    value: "08096048157, 09164395209, 07026650537, +1 (825) 883 0928",
    subtext: "Fastest response via WhatsApp",
    isWhatsApp: true
  },
  {
    icon: Mail,
    label: "Email",
    value: "genalphaedtechltd@gmail.com",
    subtext: "Direct department routing"
  },
  {
    icon: Clock,
    label: "Support Hours",
    value: "Mon – Fri, 8:00 AM – 5:00 PM",
    subtext: "Excluding public holidays"
  }
];

export default function ContactPage() {
  const [formType, setFormType] = useState("General Inquiry");
  const [form, setForm] = useState({ name: "", schoolName: "", message: "", email: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, formType }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        setForm({ name: "", schoolName: "", message: "", email: "" });
      } else {
        setError(result.error || "Failed to send message. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRoutingClick = (id: string) => {
    const types: Record<string, string> = {
      school: "Portal Setup",
      partner: "Partnership & Careers"
    };
    setFormType(types[id]);
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-white min-h-screen">
      
      {/* Section 1: The Contact Hero */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1600px] mx-auto px-6 md:px-margin text-center">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            <h1 className="font-display text-[2.5rem] md:text-[5rem] font-black text-brand-blue leading-tight tracking-tight">
              Let’s Start a Conversation.
            </h1>
            <p className="text-on-background/60 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
              Whether you’re ready to digitize your school, book a STEM training, 
              or just have a question, our team is here to help you.
            </p>
          </MotionDiv>
        </div>
      </section>

      {/* Section 2: Choose Your Path */}
      <section className="pb-16">
        <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {ROUTING_CARDS.map((card, i) => (
              <MotionDiv
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handleRoutingClick(card.id)}
                className={cn(
                  "p-8 rounded-[2rem] flex flex-col justify-between cursor-pointer border border-black/5 hover:scale-[1.02] transition-all group shadow-lg hover:shadow-xl min-h-[210px]",
                  card.color,
                  card.textColor
                )}
              >
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-black">{card.title}</h3>
                    <p className={cn(
                      "text-sm font-medium leading-relaxed",
                      card.id === 'school' ? "text-white/60" : "text-brand-blue/80"
                    )}>
                      {card.context}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 font-display font-black text-xs uppercase tracking-widest pt-2 border-t border-current/10">
                  {card.action}
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-2 transition-transform" />
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Contact Zone */}
      <section id="contact-form" className="py-16 bg-[#F8F9FA]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
            
            {/* Left Side: Direct Reach */}
            <div className="space-y-12">
              <div className="space-y-4">
                <span className="font-display text-xs font-black text-brand-blue/40 uppercase tracking-[0.4em]">
                  Direct Reach
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-black text-brand-blue tracking-tight">
                  Always Within Reach.
                </h2>
                <p className="text-on-background/60 text-lg font-medium">
                  We don't hide behind automated bots. Reach a real person who understands your mission.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {CONTACT_DETAILS.map((detail, i) => (
                  <div key={i} className="space-y-3 p-8 bg-white rounded-3xl border border-black/5 hover:border-brand-blue/20 transition-all shadow-sm">
                    <div className="w-12 h-12 rounded-xl bg-brand-blue/5 flex items-center justify-center text-brand-blue">
                      <detail.icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-brand-blue/30 uppercase tracking-widest">{detail.label}</p>
                      {detail.label === "Call / WhatsApp" ? (
                        <div className="flex flex-col gap-1.5">
                          {detail.value.split(', ').map((num, idx) => (
                            <a key={idx} href={`tel:${num}`} className="font-display font-black text-brand-blue text-sm hover:underline hover:text-brand-blue/80 transition-colors">{num}</a>
                          ))}
                        </div>
                      ) : (
                        <p className="font-display font-black text-brand-blue text-sm">{detail.value}</p>
                      )}
                      <p className="text-xs text-on-background/40 font-medium">{detail.subtext}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Side: Smart Form */}
            <div className="relative">
              <MotionDiv
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-black/5"
              >
                {isSubmitted ? (
                  <div className="text-center py-20 space-y-6">
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto text-white">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-3xl font-black text-brand-blue">Message Sent!</h3>
                      <p className="text-on-background/60 font-medium">We'll get back to you within 24 hours.</p>
                    </div>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="text-brand-blue font-display font-black text-xs uppercase tracking-widest hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-black text-brand-blue">The "GenAlpha" Smart Form</h3>
                      <p className="text-sm text-on-background/40 font-medium">Briefly tell us what you need and we'll route you instantly.</p>
                    </div>

                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-brand-blue/40 uppercase tracking-[0.2em] ml-1">Name</label>
                          <input 
                            required
                            type="text" 
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Your name"
                            className="w-full px-6 py-4 rounded-xl border border-black/5 bg-black/5 focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all font-medium"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-brand-blue/40 uppercase tracking-[0.2em] ml-1">Email</label>
                          <input 
                            required
                            type="email" 
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="email@example.com"
                            className="w-full px-6 py-4 rounded-xl border border-black/5 bg-black/5 focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all font-medium"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-brand-blue/40 uppercase tracking-[0.2em] ml-1">School Name (if applicable)</label>
                        <input 
                          type="text" 
                          value={form.schoolName}
                          onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
                          placeholder="Your institution name"
                          className="w-full px-6 py-4 rounded-xl border border-black/5 bg-black/5 focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all font-medium"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-brand-blue/40 uppercase tracking-[0.2em] ml-1">What can we help you with?</label>
                        <select 
                          value={formType}
                          onChange={(e) => setFormType(e.target.value)}
                          className="w-full px-6 py-4 rounded-xl border border-black/5 bg-black/5 focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all font-medium appearance-none cursor-pointer"
                        >
                          <option>General Inquiry</option>
                          <option>Portal Setup</option>
                          <option>CBT App</option>
                          <option>STEM & Robotics (Primary/Secondary)</option>
                          <option>ICT Training Setup</option>
                          <option>Partnership & Careers</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-brand-blue/40 uppercase tracking-[0.2em] ml-1">Message</label>
                        <textarea 
                          required
                          rows={4}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell us more about your needs..."
                          className="w-full px-6 py-4 rounded-xl border border-black/5 bg-black/5 focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all font-medium resize-none"
                        />
                      </div>
                    </div>

                    {error && (
                      <p className="text-red-500 text-xs font-medium bg-red-50 p-4 rounded-xl border border-red-100 italic">
                        {error}
                      </p>
                    )}

                    <button 
                      type="submit"
                      disabled={loading}
                      className="w-full bg-secondary-container text-brand-blue py-5 rounded-2xl font-display font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl disabled:opacity-50"
                    >
                      {loading ? "Processing..." : "Send Message"}
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </MotionDiv>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
