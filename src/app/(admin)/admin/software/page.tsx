import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Upload, HardDrive } from "lucide-react";

export const metadata: Metadata = { title: "Software Uploads — Admin" };

export default function SoftwareUploadsPage() {
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[var(--color-brand-blue)] font-display">
            Software Uploads
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Manage software releases and downloadable assets.
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Upload size={16} />}
          id="software-upload-btn"
          disabled
          title="Coming in Phase 2"
        >
          Upload Release
        </Button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--color-border)] flex items-center justify-between">
          <p className="text-sm font-semibold text-[var(--color-text-primary)]">
            Software Assets
          </p>
          <span className="text-xs text-[var(--color-text-muted)] bg-[var(--color-surface-alt)] px-2.5 py-1 rounded-full">
            0 assets
          </span>
        </div>

        {/* Column headers */}
        <div className="hidden sm:grid grid-cols-4 gap-4 px-6 py-3 bg-[var(--color-surface-alt)] text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
          <span>Name</span>
          <span>Version</span>
          <span>Uploaded</span>
          <span>Actions</span>
        </div>

        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-14 h-14 rounded-2xl bg-[var(--color-surface-alt)] flex items-center justify-center text-[var(--color-text-muted)]">
            <HardDrive size={28} />
          </div>
          <div className="text-center">
            <p className="font-semibold text-[var(--color-text-primary)]">
              No software uploaded yet
            </p>
            <p className="text-sm text-[var(--color-text-muted)] mt-1 max-w-sm">
              Upload software releases here. Files will be stored in Supabase
              Storage and linked to the downloads page.
            </p>
          </div>
          <div className="mt-2 bg-[var(--color-brand-yellow)]/10 border border-[var(--color-brand-yellow)]/20 text-xs text-[var(--color-brand-blue)] px-3 py-1.5 rounded-full font-medium">
            📅 Phase 2 Feature
          </div>
        </div>
      </div>
    </div>
  );
}
