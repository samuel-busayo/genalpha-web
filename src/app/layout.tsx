import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GenAlpha EdTech Solution Ltd",
    template: "%s | GenAlpha EdTech",
  },
  description:
    "GenAlpha EdTech Solution Ltd — Empowering the next generation through innovative educational technology solutions.",
  keywords: ["edtech", "education", "software", "GenAlpha", "Nigeria"],
  authors: [{ name: "GenAlpha EdTech Solution Ltd" }],
  creator: "GenAlpha EdTech Solution Ltd",
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "GenAlpha EdTech Solution Ltd",
    title: "GenAlpha EdTech Solution Ltd",
    description:
      "Empowering the next generation through innovative educational technology solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL,GRAD,opsz@300,0,0,24&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-background font-body-md overflow-x-hidden selection:bg-secondary-container selection:text-on-secondary-container">
        {children}
      </body>
    </html>
  );
}
