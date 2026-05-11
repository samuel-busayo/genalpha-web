"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: "dashboard",
  },
  { 
    label: "Blog Manager", 
    href: "/admin/blog", 
    icon: "article" 
  },
  {
    label: "Software Uploads",
    href: "/admin/software",
    icon: "hard_drive",
  },
  { 
    label: "Leads", 
    href: "/admin/leads", 
    icon: "group" 
  },
  {
    label: "Email Marketing",
    href: "/admin/email",
    icon: "mail",
  },
];

interface AdminSidebarProps {
  onClose?: () => void;
}

export function AdminSidebar({ onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col h-full bg-primary-container w-72 shrink-0 border-r border-white/5">
      {/* Logo */}
      <div className="flex items-center justify-between h-24 px-8 border-b border-white/10">
        <div className="flex items-center gap-4">
          <Image 
            src="/images/logo-square.webp" 
            alt="GenAlpha" 
            width={40} 
            height={40} 
            className="w-10 h-10 object-contain rounded-xl bg-white p-1.5"
          />
          <div className="flex flex-col">
            <span className="text-white text-lg font-black font-display leading-none tracking-tight">
              GenAlpha
            </span>
            <span className="text-white/40 text-xs uppercase font-black tracking-widest mt-1">Admin Suite</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-6 py-10 overflow-y-auto">
        <p className="text-xs font-black text-white/30 uppercase tracking-[0.25em] px-4 mb-6">
          Navigation
        </p>
        <ul className="space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-5 px-5 py-4 rounded-2xl text-md font-bold transition-all duration-300 group",
                    isActive
                      ? "bg-secondary-container text-on-secondary-container shadow-2xl shadow-secondary-container/20"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  )}
                >
                  <span className={cn(
                    "material-symbols-outlined text-3xl transition-colors",
                    isActive ? "text-on-secondary-container" : "text-secondary-container/60 group-hover:text-secondary-container"
                  )}>
                    {item.icon}
                  </span>
                  <span className="font-display tracking-tight text-lg">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer — Sign out */}
      <div className="px-6 py-8 border-t border-white/10">
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex items-center gap-5 w-full px-5 py-4 rounded-2xl text-md font-bold text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300 group"
          id="admin-signout"
        >
          <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform">logout</span>
          <span className="font-display tracking-tight text-lg">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
