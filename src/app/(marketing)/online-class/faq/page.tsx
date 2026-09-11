import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { MotionDiv } from "@/components/marketing/MotionWrapper";

export const metadata: Metadata = {
  title: "FAQ | GenAlpha Online Class",
  description: "Frequently asked questions about GenAlpha Online Class — live instructor-led technology courses.",
  alternates: { canonical: "/online-class/faq" },
};

const ALL_FAQS = [
  { id: "what-is", title: "What is GenAlpha Online Class?", content: "GenAlpha Online Class is a live, instructor-led technology learning platform. Unlike recorded course platforms, all our sessions are live — you get real-time interaction with a dedicated instructor, not pre-recorded videos." },
  { id: "who-can-join", title: "Who can join?", content: "Anyone! Parents can register their children (wards) from age 8 upward. Individuals (adults and teenagers) can also register themselves. We have courses designed for different age groups and experience levels." },
  { id: "kyi", title: "What is the KYI session?", content: "KYI stands for Know Your Instructor. Before your classes begin, we schedule a short introductory session between you and your assigned instructor — completely free. You get to meet them, ask questions, and decide if it's the right fit. If not, you can request a different instructor." },
  { id: "class-frequency", title: "How often are classes held?", content: "Class frequency is completely flexible — from once a week to multiple sessions weekly depending on your schedule and pace. You choose your preferred days and time windows during registration." },
  { id: "timezone", title: "I'm not in Nigeria. Can I still join?", content: "Absolutely. We support learners from any timezone — Nigeria, Canada, UK, and beyond. Our scheduling system uses IANA timezone identifiers (e.g. America/Toronto, Europe/London) so class times are always shown correctly in your local time." },
  { id: "pricing", title: "How does pricing work?", content: "Our courses are priced per hour, with both Naira (₦) and USD pricing available. You purchase a package of hours upfront. The system tracks your hours consumed and remaining, and you can top up as needed." },
  { id: "platform", title: "What platform are classes held on?", content: "Classes are held via Google Meet or Zoom. The meeting link is shared in your portal before each session. You don't need any special software — just a modern browser." },
  { id: "assignments", title: "Are there assignments?", content: "Yes. Instructors assign practical work after sessions. Learners submit through their portal. Instructors review, score, and give written feedback. Parents can see all submissions in their parent portal." },
  { id: "progress", title: "How is progress tracked?", content: "Your portal shows modules completed, assignments submitted, classes attended, and an overall progress percentage. Instructors also submit a weekly report that goes directly to parents and learners." },
  { id: "certificate", title: "Is the certificate recognised?", content: "GenAlpha certificates are issued by GenAlpha EdTech Solution Ltd, a registered company. Each certificate has a unique ID and QR code that anyone can scan to verify. The certificates serve as strong practical skills records." },
  { id: "instructor-change", title: "Can I change my instructor?", content: "Yes. If at any point you feel your instructor is not the right fit, you can submit an instructor change request through your portal. Admin will review and find a suitable replacement." },
  { id: "cancel", title: "Can I cancel my enrollment?", content: "Yes. Contact our support team. Unconsumed hours are handled per our terms of service. Our cancellation policy is designed to be fair." },
  { id: "laptop", title: "What equipment does my child need?", content: "Requirements vary by course — they're listed on each course detail page. Most courses require a laptop or desktop computer and a stable internet connection. Some courses (like Robotics) may require specific hardware listed in the course requirements." },
  { id: "payment", title: "How do I make payment?", content: "Payment details are provided after your application is approved and your KYI session is completed. We accept bank transfers and major payment methods. Nigerian learners pay in Naira; international learners can pay in USD." },
];

export default function FAQPage() {
  return (
    <div className="bg-background py-16 md:py-24">
      <div className="max-w-[900px] mx-auto px-6 md:px-12">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-secondary-container/10 px-6 py-2 rounded-full mb-4 border border-secondary-container/20">
            <p className="text-brand-blue font-label-caps tracking-[0.3em] font-black uppercase text-[10px]">FAQ</p>
          </div>
          <h1 className="font-display font-black text-3xl md:text-5xl text-brand-blue leading-tight mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-on-surface-variant text-base md:text-lg max-w-2xl mx-auto">
            Everything you need to know about GenAlpha Online Class.{" "}
            <Link href="/contact" className="text-brand-blue hover:underline font-medium">
              Contact us
            </Link>{" "}
            if you don't see your question here.
          </p>
        </MotionDiv>

        <div className="bg-white rounded-2xl border border-outline-variant p-6 md:p-8">
          <Accordion items={ALL_FAQS} />
        </div>

        <div className="text-center mt-12">
          <p className="text-on-surface-variant mb-4">Ready to get started?</p>
          <Link
            href="/online-class/register"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-blue text-secondary-container font-display font-black rounded-full text-sm hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Register for a Class →
          </Link>
        </div>
      </div>
    </div>
  );
}
