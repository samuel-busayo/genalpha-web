import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | GenAlpha EdTech",
  description: "Get in touch with GenAlpha EdTech Solution Ltd. Whether you’re ready to digitize your school or book a STEM training, our team is here to help.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
