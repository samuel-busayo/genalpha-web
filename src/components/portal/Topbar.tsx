"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Bell, ChevronDown, User, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import type { UserRole } from "@/types/database";

interface TopbarProps {
  displayName: string;
  avatarUrl?: string;
  role: UserRole;
  onMenuClick: () => void;
}

const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: "Administrator",
  INSTRUCTOR: "Instructor",
  PARENT: "Parent",
  LEARNER: "Learner",
  INDIVIDUAL: "Individual",
};

export function Topbar({ displayName, avatarUrl, role, onMenuClick }: TopbarProps) {
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  };

  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 w-full bg-white border-b border-outline-variant px-4 md:px-6 h-14 flex items-center justify-between gap-4">
      {/* Left: hamburger + breadcrumb area */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors"
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>
        <div className="hidden sm:block">
          <p className="text-xs text-on-surface-variant font-medium">GenAlpha Online Class</p>
        </div>
      </div>

      {/* Right: notifications + user */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button className="relative p-2 rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors">
          <Bell size={20} />
          {/* Unread badge */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* User Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((v) => !v)}
            className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-surface-container transition-colors"
          >
            {/* Avatar */}
            <div className="w-8 h-8 rounded-lg overflow-hidden bg-brand-blue flex items-center justify-center text-white text-xs font-bold shrink-0">
              {avatarUrl ? (
                <img src={avatarUrl} alt={displayName} className="w-full h-full object-cover" />
              ) : (
                initials
              )}
            </div>
            <div className="hidden sm:flex flex-col items-start">
              <span className="text-sm font-semibold text-brand-blue leading-tight">{displayName}</span>
              <span className="text-[10px] text-on-surface-variant font-medium">{ROLE_LABELS[role]}</span>
            </div>
            <ChevronDown
              size={14}
              className={cn(
                "text-on-surface-variant transition-transform duration-200",
                dropdownOpen && "rotate-180"
              )}
            />
          </button>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] w-52 bg-white rounded-xl border border-outline-variant shadow-lg z-50 py-1 overflow-hidden">
              <div className="px-4 py-3 border-b border-outline-variant">
                <p className="text-sm font-semibold text-brand-blue">{displayName}</p>
                <p className="text-xs text-on-surface-variant">{ROLE_LABELS[role]}</p>
              </div>
              <div className="py-1">
                <DropdownItem icon={<User size={15} />} label="Profile" href={`/portal/${role.toLowerCase()}/profile`} onClick={() => setDropdownOpen(false)} />
                <DropdownItem icon={<Settings size={15} />} label="Settings" href={`/portal/${role.toLowerCase()}/settings`} onClick={() => setDropdownOpen(false)} />
                <div className="border-t border-outline-variant mt-1 pt-1">
                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={15} />
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function DropdownItem({
  icon,
  label,
  href,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-2.5 px-4 py-2 text-sm text-on-surface hover:bg-surface-container transition-colors"
    >
      <span className="text-on-surface-variant">{icon}</span>
      {label}
    </Link>
  );
}
