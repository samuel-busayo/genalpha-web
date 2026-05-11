"use client";

import { useState } from "react";
import { AdminSidebar } from "./AdminSidebar";

interface AdminTopBarProps {
  title: string;
  userEmail?: string;
}

export function AdminTopBar({ title, userEmail }: AdminTopBarProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-md"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-50 lg:hidden transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <AdminSidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Top bar */}
      <header className="h-24 bg-white border-b border-outline-variant flex items-center justify-between px-8 sm:px-12 shrink-0 z-30 shadow-sm">
        <div className="flex items-center gap-6">
          <button
            className="lg:hidden p-3 rounded-2xl hover:bg-surface-container-low text-brand-blue transition-colors border border-outline-variant"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
          <h1 className="text-2xl md:text-3xl font-black text-brand-blue font-display tracking-tight">
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-8">
          <button className="relative p-3 rounded-2xl hover:bg-surface-container-low text-slate-500 transition-colors border border-outline-variant group">
            <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform">notifications</span>
            <span className="absolute top-3 right-3 w-3 h-3 rounded-full bg-secondary-container border-2 border-white shadow-sm" />
          </button>
          <div className="flex items-center gap-4 pl-6 border-l border-outline-variant">
            <div className="flex flex-col text-right hidden md:flex">
              <span className="text-md font-black text-brand-blue leading-none uppercase tracking-wider">Admin</span>
              <span className="text-xs text-slate-400 font-bold mt-1.5 lowercase truncate max-w-[200px]">
                {userEmail ?? "genalpha@admin.com"}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-brand-blue flex items-center justify-center text-secondary-container text-lg font-black font-display shadow-xl hover:scale-105 transition-transform cursor-pointer">
              {userEmail ? userEmail[0].toUpperCase() : "A"}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
