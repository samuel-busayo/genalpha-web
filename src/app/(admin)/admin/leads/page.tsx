import type { Metadata } from "next";
import { Users } from "lucide-react";

export const metadata: Metadata = { title: "Leads — Admin" };

const TABLE_HEADERS = ["Name", "Email", "Phone", "Source", "Date"];

export default function LeadsPage() {
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[var(--color-brand-blue)] font-display">
            Leads
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            View all contact form submissions and download requests.
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--color-border)] flex items-center justify-between">
          <p className="text-sm font-semibold text-[var(--color-text-primary)]">All Leads</p>
          <span className="text-xs text-[var(--color-text-muted)] bg-[var(--color-surface-alt)] px-2.5 py-1 rounded-full">
            0 leads
          </span>
        </div>

        {/* Column headers */}
        <div className="hidden sm:grid grid-cols-5 gap-4 px-6 py-3 bg-[var(--color-surface-alt)] text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
          {TABLE_HEADERS.map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>

        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-14 h-14 rounded-2xl bg-[var(--color-surface-alt)] flex items-center justify-center text-[var(--color-text-muted)]">
            <Users size={28} />
          </div>
          <div className="text-center">
            <p className="font-semibold text-[var(--color-text-primary)]">
              No leads captured yet
            </p>
            <p className="text-sm text-[var(--color-text-muted)] mt-1 max-w-sm">
              When visitors submit the contact form, their details will appear
              here for follow-up.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
