"use client";

import { useState } from "react";
import { leadSchema } from "@/schemas/lead.schema";

const CONTACT_INFO = [
  {
    icon: "mail",
    label: "Email",
    value: "genalphaedtechltd@gmail.com",
    href: "mailto:genalphaedtechltd@gmail.com",
  },
  {
    icon: "location_on",
    label: "Location",
    value: "Nigeria",
    href: null,
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = leadSchema.safeParse({ ...form, source: "contact_form" });

    if (!parsed.success) {
      const flattened = parsed.error.flatten();
      const fieldErrors: Record<string, string> = {};
      for (const [key, value] of Object.entries(flattened.fieldErrors)) {
        if (value && value.length > 0) {
          fieldErrors[key] = value[0];
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (res.ok) {
        setSuccess(true);
        setForm({ name: "", email: "", phone: "", message: "" });
      }
    } catch {
      setErrors({ email: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden min-h-screen">
      {/* Header */}
      <section className="relative py-xl bg-surface-container border-b border-outline-variant overflow-hidden">
        <div className="max-w-4xl mx-auto px-margin text-center py-12">
          <p className="text-secondary-container font-label-caps mb-base tracking-[0.2em]">GET IN TOUCH</p>
          <h1 className="text-display font-display text-brand-blue mb-md">Connect With Us</h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Have a question about our products? Want to partner with us? We&apos;d
            love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-section-gap max-w-7xl mx-auto px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-xl">
          {/* Info Side */}
          <div className="lg:col-span-2 space-y-xl">
            <h2 className="font-display text-h1 text-brand-blue">Contact Details</h2>
            <div className="space-y-lg">
              {CONTACT_INFO.map((item, i) => (
                <div key={i} className="flex items-start gap-lg glass-card p-xl rounded-3xl border border-outline-variant shadow-sm hover:shadow-md transition-all group">
                  <div className="w-16 h-16 bg-surface-container-low rounded-2xl flex items-center justify-center border border-outline-variant shrink-0 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-secondary-container text-4xl font-black">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-secondary-container font-label-caps text-xs tracking-[0.2em] mb-1">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-brand-blue text-h3 font-black hover:text-secondary-container transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-brand-blue text-h3 font-black">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Extra info */}
            <div className="p-xl bg-secondary-container/5 border border-secondary-container/10 rounded-[2.5rem]">
              <h4 className="font-display text-h3 text-brand-blue mb-md leading-tight">Why Contact Us?</h4>
              <ul className="space-y-md text-on-surface-variant text-body-lg leading-relaxed">
                <li className="flex items-center gap-md">
                  <span className="material-symbols-outlined text-secondary-container font-black">check_circle</span>
                  Schedule a personalized school demo
                </li>
                <li className="flex items-center gap-md">
                  <span className="material-symbols-outlined text-secondary-container font-black">check_circle</span>
                  Inquire about bulk licensing
                </li>
                <li className="flex items-center gap-md">
                  <span className="material-symbols-outlined text-secondary-container font-black">check_circle</span>
                  Partner with us for state deployments
                </li>
              </ul>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-3">
            <div className="glass-card p-xl md:p-16 rounded-[3rem] border border-outline-variant shadow-2xl">
              {success ? (
                <div className="text-center py-xl space-y-xl animate-fade-in">
                  <span className="material-symbols-outlined text-secondary-container text-7xl font-black">check_circle</span>
                  <h3 className="font-display text-h1 text-brand-blue">Message Received!</h3>
                  <p className="text-on-surface-variant text-body-lg">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setSuccess(false)}
                    className="px-xl py-lg bg-primary-container text-white font-display font-black text-h3 rounded-xl hover:scale-105 transition-all shadow-xl"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-xl">
                  <h3 className="font-display text-h1 text-brand-blue leading-tight">Send a Message</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                    <div className="space-y-base">
                      <label className="text-brand-blue font-black uppercase tracking-widest text-xs ml-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full bg-surface-container-low border border-outline-variant rounded-2xl px-xl py-lg text-brand-blue placeholder:text-slate-300 focus:outline-none focus:border-secondary-container focus:ring-4 focus:ring-secondary-container/10 transition-all"
                        required
                      />
                      {errors.name && <p className="text-red-500 text-xs ml-2">{errors.name}</p>}
                    </div>
                    <div className="space-y-base">
                      <label className="text-brand-blue font-black uppercase tracking-widest text-xs ml-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@school.edu.ng"
                        className="w-full bg-surface-container-low border border-outline-variant rounded-2xl px-xl py-lg text-brand-blue placeholder:text-slate-300 focus:outline-none focus:border-secondary-container focus:ring-4 focus:ring-secondary-container/10 transition-all"
                        required
                      />
                      {errors.email && <p className="text-red-500 text-xs ml-2">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="space-y-base">
                    <label className="text-brand-blue font-black uppercase tracking-widest text-xs ml-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+234 800 000 0000"
                      className="w-full bg-surface-container-low border border-outline-variant rounded-2xl px-xl py-lg text-brand-blue placeholder:text-slate-300 focus:outline-none focus:border-secondary-container focus:ring-4 focus:ring-secondary-container/10 transition-all"
                    />
                  </div>

                  <div className="space-y-base">
                    <label className="text-brand-blue font-black uppercase tracking-widest text-xs ml-2">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us how we can help your school..."
                      className="w-full bg-surface-container-low border border-outline-variant rounded-2xl px-xl py-lg text-brand-blue placeholder:text-slate-300 focus:outline-none focus:border-secondary-container focus:ring-4 focus:ring-secondary-container/10 transition-all resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-lg bg-primary-container text-white font-display font-black text-h3 rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-2xl"
                  >
                    {loading ? 'Sending Request...' : 'Send Message Now'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
