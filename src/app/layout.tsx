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
    default: "GenAlpha EdTech | Smart School Ecosystems & STEM Robotics Nigeria",
    template: "%s | GenAlpha EdTech",
  },
  description:
    "GenAlpha EdTech Solution Ltd — Leading provider of smart school management portals, hybrid CBT software, and practical STEM/Robotics training for Nigerian schools.",
  keywords: [
    "EdTech Nigeria", 
    "School Management System Nigeria", 
    "SchMgtPortal", 
    "STEM Education Nigeria", 
    "Robotics for Schools", 
    "CBT Software Nigeria", 
    "GenAlpha EdTech",
    "Digital Learning Ecosystems"
  ],
  authors: [{ name: "GenAlpha EdTech Solution Ltd" }],
  creator: "GenAlpha EdTech Solution Ltd",
  metadataBase: new URL("https://genalphaedtech.com"),
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "GenAlpha EdTech Solution Ltd",
    title: "GenAlpha EdTech | Powering the Future of Nigerian Education",
    description:
      "Transform your school with intelligent digital ecosystems, automated management, and hands-on robotics training.",
    images: [
      {
        url: "/images/genalpha_herosection.webp",
        width: 1200,
        height: 630,
        alt: "GenAlpha EdTech - Smart Learning Innovation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GenAlpha EdTech | Smart School Ecosystems",
    description: "Leading the digital transformation of schools in Nigeria with smart software and STEM labs.",
    images: ["/images/genalpha_herosection.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: "/images/logo-square.webp",
    shortcut: "/images/logo-square.webp",
    apple: "/images/logo-square.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GenAlpha EdTech Solution Ltd",
    "alternateName": "GenAlpha EdTech",
    "url": "https://genalphaedtech.com",
    "logo": "https://genalphaedtech.com/images/logo-square.webp",
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "08096048157",
        "contactType": "customer support",
        "areaServed": "NG",
        "availableLanguage": "English"
      },
      {
        "@type": "ContactPoint",
        "telephone": "09164395209",
        "contactType": "sales",
        "areaServed": "NG",
        "availableLanguage": "English"
      },
      {
        "@type": "ContactPoint",
        "telephone": "+18258830928",
        "contactType": "Calgary branch office",
        "areaServed": "CA",
        "availableLanguage": "English"
      }
    ],
    "sameAs": [
      "https://instagram.com/genalphaedtech",
      "https://x.com/genalphaedtech",
      "https://web.facebook.com/profile.php?id=61589435770339",
      "https://tiktok.com/@genalphaedtech"
    ],
    "description": "GenAlpha EdTech Solution Ltd provides intelligent digital ecosystems, school management portals, and STEM/Robotics training for modern institutions in Nigeria.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Lagos",
      "addressCountry": "NG"
    }
  };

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-background font-body-md overflow-x-hidden selection:bg-secondary-container selection:text-on-secondary-container">
        {children}
      </body>
    </html>
  );
}
