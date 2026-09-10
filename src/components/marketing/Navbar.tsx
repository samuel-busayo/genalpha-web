"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Online Class", href: "/online-class" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export function MarketingNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 w-[95%] md:w-[85%] lg:w-[75%] max-w-[1440px] z-50 flex justify-between items-center px-4 sm:px-8 py-3 mx-auto bg-surface/80 backdrop-blur-[20px] border border-outline-variant shadow-lg rounded-full transition-all duration-300 mt-4">
      {/* Logo */}
      <Link href="/" className="flex items-center shrink-0">
        <Image 
          src="/images/logo-rectangle.webp" 
          alt="GenAlpha EdTech Logo" 
          width={150} 
          height={40} 
          className="h-7 w-auto object-contain"
          priority
        />
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex gap-6">
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-display text-[11px] tracking-[0.2em] uppercase font-bold transition-all duration-300 ease-in-out px-2 pb-0.5",
                isActive
                  ? "text-brand-blue border-b-2 border-secondary-container"
                  : "text-slate-500 hover:text-brand-blue"
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      {/* CTA + Hamburger */}
      <div className="flex items-center gap-4">
        <Link href="https://schmgtportal.com" target="_blank" rel="noopener noreferrer" className="hidden lg:block">
          <button className="px-5 py-2 bg-secondary-container text-brand-blue font-display text-[11px] font-black rounded-full hover:scale-105 active:scale-95 duration-200 transition-all shadow-sm hover:shadow-md">
            SchMgtPortal
          </button>
        </Link>
        <Link href="/login" className="hidden lg:block">
          <button className="px-5 py-2 bg-brand-blue text-white font-display text-[11px] font-black rounded-full hover:scale-105 active:scale-95 duration-200 transition-all shadow-sm hover:shadow-md">
            Sign In
          </button>
        </Link>
        <button
          className="md:hidden text-brand-blue p-2 rounded-xl hover:bg-surface-container transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-[calc(100%+12px)] left-0 w-full md:hidden bg-surface border border-outline-variant animate-fade-in shadow-2xl rounded-2xl overflow-hidden">
          <ul className="flex flex-col px-4 py-6 gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex px-6 py-4 rounded-xl text-sm font-display font-black uppercase tracking-widest transition-all",
                      isActive
                        ? "bg-secondary-container text-on-secondary-container"
                        : "text-brand-blue/70 hover:text-brand-blue hover:bg-surface-container"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
