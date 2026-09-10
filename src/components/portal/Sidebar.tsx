"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/database";

interface NavItem {
  label: string;
  href: string;
  icon: string; // Material Symbols icon name
}

const NAV_BY_ROLE: Record<UserRole, NavItem[]> = {
  ADMIN: [
    { label: "Dashboard", href: "/portal/admin", icon: "dashboard" },
    { label: "Applications", href: "/portal/admin/applications", icon: "inbox" },
    { label: "Enrollments", href: "/portal/admin/enrollments", icon: "school" },
    { label: "Learners", href: "/portal/admin/learners", icon: "people" },
    { label: "Instructors", href: "/portal/admin/instructors", icon: "person_pin" },
    { label: "Courses", href: "/portal/admin/courses", icon: "menu_book" },
    { label: "Classes", href: "/portal/admin/classes", icon: "event" },
    { label: "Assignments", href: "/portal/admin/assignments", icon: "assignment" },
    { label: "Reports", href: "/portal/admin/reports", icon: "bar_chart" },
    { label: "Badges", href: "/portal/admin/badges", icon: "emoji_events" },
    { label: "Certificates", href: "/portal/admin/certificates", icon: "workspace_premium" },
    { label: "Payments", href: "/portal/admin/payments", icon: "payments" },
    { label: "Notifications", href: "/portal/admin/notifications", icon: "notifications" },
    { label: "Settings", href: "/portal/admin/settings", icon: "settings" },
  ],
  INSTRUCTOR: [
    { label: "Dashboard", href: "/portal/instructor", icon: "dashboard" },
    { label: "My Students", href: "/portal/instructor/students", icon: "people" },
    { label: "My Classes", href: "/portal/instructor/classes", icon: "event" },
    { label: "Assignments", href: "/portal/instructor/assignments", icon: "assignment" },
    { label: "Reports", href: "/portal/instructor/reports", icon: "bar_chart" },
    { label: "Availability", href: "/portal/instructor/availability", icon: "schedule" },
    { label: "Profile", href: "/portal/instructor/profile", icon: "person" },
    { label: "Notifications", href: "/portal/instructor/notifications", icon: "notifications" },
  ],
  PARENT: [
    { label: "Dashboard", href: "/portal/parent", icon: "dashboard" },
    { label: "My Wards", href: "/portal/parent/wards", icon: "family_restroom" },
    { label: "Classes", href: "/portal/parent/classes", icon: "event" },
    { label: "Progress", href: "/portal/parent/progress", icon: "trending_up" },
    { label: "Reports", href: "/portal/parent/reports", icon: "bar_chart" },
    { label: "Assignments", href: "/portal/parent/assignments", icon: "assignment" },
    { label: "Badges", href: "/portal/parent/badges", icon: "emoji_events" },
    { label: "Certificates", href: "/portal/parent/certificates", icon: "workspace_premium" },
    { label: "Payments", href: "/portal/parent/payments", icon: "payments" },
    { label: "Notifications", href: "/portal/parent/notifications", icon: "notifications" },
    { label: "Settings", href: "/portal/parent/settings", icon: "settings" },
  ],
  LEARNER: [
    { label: "Dashboard", href: "/portal/learner", icon: "dashboard" },
    { label: "My Classes", href: "/portal/learner/classes", icon: "event" },
    { label: "My Progress", href: "/portal/learner/progress", icon: "trending_up" },
    { label: "Assignments", href: "/portal/learner/assignments", icon: "assignment" },
    { label: "Reports", href: "/portal/learner/reports", icon: "bar_chart" },
    { label: "Badges", href: "/portal/learner/badges", icon: "emoji_events" },
    { label: "Certificates", href: "/portal/learner/certificates", icon: "workspace_premium" },
    { label: "My Instructor", href: "/portal/learner/instructor", icon: "person_pin" },
    { label: "Profile", href: "/portal/learner/profile", icon: "person" },
  ],
  INDIVIDUAL: [
    { label: "Dashboard", href: "/portal/individual", icon: "dashboard" },
    { label: "My Classes", href: "/portal/individual/classes", icon: "event" },
    { label: "My Progress", href: "/portal/individual/progress", icon: "trending_up" },
    { label: "Assignments", href: "/portal/individual/assignments", icon: "assignment" },
    { label: "Reports", href: "/portal/individual/reports", icon: "bar_chart" },
    { label: "Badges", href: "/portal/individual/badges", icon: "emoji_events" },
    { label: "Certificates", href: "/portal/individual/certificates", icon: "workspace_premium" },
    { label: "My Instructor", href: "/portal/individual/instructor", icon: "person_pin" },
    { label: "Billing", href: "/portal/individual/billing", icon: "payments" },
    { label: "Account", href: "/portal/individual/account", icon: "manage_accounts" },
  ],
};

const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: "Administrator",
  INSTRUCTOR: "Instructor",
  PARENT: "Parent",
  LEARNER: "Learner",
  INDIVIDUAL: "Individual",
};

interface SidebarProps {
  role: UserRole;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ role, open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const navItems = NAV_BY_ROLE[role] ?? [];

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-64 bg-brand-blue text-white z-40 border-r border-white/10">
        <SidebarContent role={role} navItems={navItems} pathname={pathname} />
      </aside>

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full w-72 bg-brand-blue text-white z-40 flex flex-col transform transition-transform duration-300 ease-in-out lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <Image src="/images/logo-rectangle.webp" alt="GenAlpha" width={110} height={30} className="h-6 w-auto brightness-0 invert" />
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>
        <SidebarContent role={role} navItems={navItems} pathname={pathname} onItemClick={onClose} />
      </aside>
    </>
  );
}

function SidebarContent({
  role,
  navItems,
  pathname,
  onItemClick,
}: {
  role: UserRole;
  navItems: NavItem[];
  pathname: string;
  onItemClick?: () => void;
}) {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Logo — desktop only */}
      <div className="hidden lg:flex items-center px-6 py-5 border-b border-white/10">
        <Image src="/images/logo-rectangle.webp" alt="GenAlpha" width={120} height={32} className="h-7 w-auto brightness-0 invert" />
      </div>

      {/* Role badge */}
      <div className="px-5 py-3 border-b border-white/10">
        <span className="text-[10px] font-black tracking-[0.25em] uppercase text-secondary-container bg-secondary-container/10 px-2.5 py-1 rounded-full">
          {ROLE_LABELS[role]}
        </span>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== `/portal/${role.toLowerCase()}` && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onItemClick}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group",
                isActive
                  ? "bg-secondary-container text-brand-blue font-semibold"
                  : "text-white/75 hover:text-white hover:bg-white/10"
              )}
            >
              <span
                className={cn(
                  "material-symbols-outlined text-[20px] leading-none",
                  isActive ? "text-brand-blue" : "text-white/60 group-hover:text-white"
                )}
                data-weight={isActive ? "fill" : undefined}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 pb-4 pt-2 border-t border-white/10 space-y-0.5">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/10 transition-all"
        >
          <span className="material-symbols-outlined text-[20px] leading-none">home</span>
          Back to Website
        </Link>
        <form action="/auth/signout" method="post">
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/60 hover:text-red-300 hover:bg-red-500/10 transition-all"
          >
            <span className="material-symbols-outlined text-[20px] leading-none">logout</span>
            Sign Out
          </button>
        </form>
      </div>
    </div>
  );
}
