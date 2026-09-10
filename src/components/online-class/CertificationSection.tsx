"use client";

import Link from "next/link";
import { MotionDiv } from "@/components/marketing/MotionWrapper";
import { QrCode, Shield, Download } from "lucide-react";

export function CertificationSection() {
  return (
    <section id="certification" className="py-16 md:py-24 bg-[#F9FAFB]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Certificate mockup */}
          <MotionDiv
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="w-full max-w-md bg-white rounded-3xl border-2 border-outline-variant shadow-2xl overflow-hidden">
              {/* Certificate header */}
              <div className="bg-brand-blue p-6 text-center">
                <div className="inline-flex items-center gap-2 bg-secondary-container/15 px-4 py-1.5 rounded-full mb-3">
                  <span className="w-2 h-2 rounded-full bg-secondary-container" />
                  <span className="text-secondary-container text-[10px] font-black tracking-[0.2em] uppercase">Verified Certificate</span>
                </div>
                <p className="text-white/70 text-sm">This certifies that</p>
                <p className="font-display font-black text-3xl text-secondary-container mt-1">David Johnson</p>
              </div>

              {/* Certificate body */}
              <div className="p-6 text-center">
                <p className="text-on-surface-variant text-sm mb-2">has successfully completed</p>
                <p className="font-display font-black text-xl text-brand-blue mb-1">Frontend Web Development</p>
                <p className="text-on-surface-variant text-sm mb-5">Beginner Level · GenAlpha EdTech Solution Ltd</p>

                <div className="flex items-center justify-between border-t border-outline-variant pt-4">
                  <div className="text-left">
                    <p className="text-xs text-on-surface-variant">Certificate ID</p>
                    <p className="font-mono text-sm font-bold text-brand-blue">GA-2026-000123</p>
                    <p className="text-xs text-on-surface-variant mt-1">Issued: Sept 10, 2026</p>
                  </div>
                  {/* QR Code placeholder */}
                  <div className="w-16 h-16 bg-surface-container rounded-xl flex items-center justify-center">
                    <QrCode size={32} className="text-brand-blue/40" />
                  </div>
                </div>
              </div>

              {/* Certificate footer */}
              <div className="bg-secondary-container/10 px-6 py-3 flex items-center justify-center gap-2">
                <Shield size={14} className="text-brand-blue" />
                <p className="text-brand-blue text-xs font-semibold">Verify at genalphaedtech.com/verify/GA-2026-000123</p>
              </div>
            </div>
          </MotionDiv>

          {/* Right: Content */}
          <MotionDiv
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="inline-block bg-secondary-container/10 px-5 py-2 rounded-full mb-5 border border-secondary-container/20">
              <p className="text-brand-blue font-label-caps tracking-[0.3em] font-black uppercase text-[10px]">CERTIFICATION</p>
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl text-brand-blue leading-tight mb-5">
              Earn a Certificate That Means Something
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed mb-6">
              Complete your course and receive a GenAlpha certificate with a unique ID and QR code. Anyone — a school, employer, or parent — can instantly verify it online.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  icon: <Shield size={18} />,
                  title: "Publicly Verifiable",
                  desc: "Scan the QR code to verify any certificate on our public verification page.",
                },
                {
                  icon: <Download size={18} />,
                  title: "Downloadable PDF",
                  desc: "Download and share your certificate anywhere — LinkedIn, school portfolios, applications.",
                },
                {
                  icon: <QrCode size={18} />,
                  title: "Unique Certificate ID",
                  desc: "Every certificate has a unique GenAlpha ID (e.g. GA-2026-000123) tied to the learner's record.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/8 flex items-center justify-center text-brand-blue shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-brand-blue text-sm mb-0.5">{item.title}</p>
                    <p className="text-on-surface-variant text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/online-class/register"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-blue text-secondary-container font-display font-black rounded-full text-sm hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
            >
              Start Your Journey →
            </Link>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
