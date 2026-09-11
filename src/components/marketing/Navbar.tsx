"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, X, ExternalLink } from "lucide-react";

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
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Tablet and Desktop CTAs (visible from md breakpoint up) */}
        <Link href="https://schmgtportal.com" target="_blank" rel="noopener noreferrer" className="hidden md:block">
          <button className="px-4 lg:px-5 py-2 bg-secondary-container text-brand-blue font-display text-[11px] font-black rounded-full hover:scale-105 active:scale-95 duration-200 transition-all shadow-sm hover:shadow-md cursor-pointer">
            SchMgtPortal
          </button>
        </Link>
        <Link href="/login" className="hidden md:block">
          <button className="px-4 lg:px-5 py-2 bg-brand-blue text-white font-display text-[11px] font-black rounded-full hover:scale-105 active:scale-95 duration-200 transition-all shadow-sm hover:shadow-md cursor-pointer">
            Sign In
          </button>
        </Link>

        {/* Quick Mobile Sign In button in header */}
        <Link href="/login" className="md:hidden">
          <button className="px-3.5 py-1.5 bg-brand-blue text-white font-display text-[10px] font-black rounded-full shadow-xs active:scale-95 transition-all cursor-pointer">
            Sign In
          </button>
        </Link>

        <button
          className="md:hidden text-brand-blue p-2 rounded-xl hover:bg-surface-container transition-colors cursor-pointer"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="absolute top-[calc(100%+12px)] left-0 w-full md:hidden bg-surface border border-outline-variant animate-fade-in shadow-2xl rounded-2xl overflow-hidden p-4">
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex px-5 py-3 rounded-xl text-xs font-display font-black uppercase tracking-widest transition-all",
                      isActive
                        ? "bg-secondary-container text-on-secondary-container"
                        : "text-brand-blue/75 hover:text-brand-blue hover:bg-surface-container"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Action CTAs inside Mobile Menu */}
          <div className="pt-3 mt-3 border-t border-outline-variant/60 flex flex-col sm:flex-row gap-2.5">
            <Link
              href="https://schmgtportal.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-secondary-container text-brand-blue font-display text-xs font-black rounded-xl shadow-xs hover:shadow-md transition-all active:scale-[0.98]"
            >
              <span>SchMgtPortal</span>
              <ExternalLink size={14} />
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-brand-blue text-white font-display text-xs font-black rounded-xl shadow-xs hover:shadow-md transition-all active:scale-[0.98]"
            >
              <span>Sign In</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
