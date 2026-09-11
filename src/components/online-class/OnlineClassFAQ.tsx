"use client";

import { Accordion } from "@/components/ui/Accordion";

const FAQ_ITEMS = [
  {
    id: "what-is",
    title: "What is GenAlpha Online Class?",
    content:
      "GenAlpha Online Class is a live, instructor-led technology learning platform. Unlike recorded course platforms, all our sessions are live — you get real-time interaction with a dedicated instructor, not pre-recorded videos.",
  },
  {
    id: "who-can-join",
    title: "Who can join GenAlpha Online Class?",
    content:
      "Anyone! Parents can register their children (wards) from age 8 upward. Individuals (adults and teenagers) can also register themselves. We have courses designed for different age groups and experience levels.",
  },
  {
    id: "kyi",
    title: "What is the KYI session?",
    content:
      "KYI stands for Know Your Instructor. Before your classes begin, we schedule a short introductory session between you and your assigned instructor — completely free. You get to meet them, ask questions, and decide if it's the right fit. If not, you can request a different instructor.",
  },
  {
    id: "how-many-classes",
    title: "How often are classes held?",
    content:
      "Class frequency is flexible to match your needs — from once a week to multiple sessions weekly depending on your schedule and preferred pace. You select your days and time windows during registration.",
  },
  {
    id: "timezone",
    title: "I'm not in Nigeria. Can I still join?",
    content:
      "Absolutely. We support learners from any timezone — Nigeria, Canada, UK, and beyond. Our scheduling system uses IANA timezone identifiers (e.g. America/Toronto, Europe/London) so class times are always shown correctly in your local time.",
  },
  {
    id: "pricing",
    title: "How does pricing work?",
    content:
      "Our courses are priced per hour, with both Naira (₦) and USD pricing. You purchase a package of hours upfront. The system tracks your hours consumed and remaining. You can top up hours as needed.",
  },
  {
    id: "platform",
    title: "What platform are live classes held on?",
    content:
      "Classes are held via Google Meet or Zoom. The meeting link is shared in your portal before each session. You don't need to install any special software — just a modern browser.",
  },
  {
    id: "assignments",
    title: "Are there assignments?",
    content:
      "Yes. Instructors assign practical work after sessions. You submit through your learner portal. Instructors review, score, and give feedback. Parents can see all submissions and feedback in their own portal.",
  },
  {
    id: "certificate",
    title: "Is the certificate recognized?",
    content:
      "GenAlpha certificates are issued by GenAlpha EdTech Solution Ltd, a registered company. Each certificate has a unique ID and QR code that anyone can scan to verify on our public verification page. While we recommend checking with specific institutions about their recognition policies, the certificates carry strong credibility as a practical skills record.",
  },
  {
    id: "cancel",
    title: "Can I cancel my enrollment?",
    content:
      "Yes. Contact our support team. Our cancellation and refund policy is designed to be fair. Unconsumed hours are handled per our terms of service.",
  },
];

export function OnlineClassFAQ() {
  return <Accordion items={FAQ_ITEMS} />;
}
