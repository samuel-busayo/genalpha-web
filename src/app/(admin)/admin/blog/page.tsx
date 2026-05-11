import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Plus, FileText } from "lucide-react";

export const metadata: Metadata = { title: "Blog Manager — Admin" };

export default function BlogManagerPage() {
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[var(--color-brand-blue)] font-display">
            Blog Manager
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Create and manage blog posts and articles.
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus size={16} />}
          id="blog-new-post"
          disabled
          title="Coming in Phase 2"
        >
          New Post
        </Button>
      </div>

      {/* Table placeholder */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--color-border)] flex items-center justify-between">
          <p className="text-sm font-semibold text-[var(--color-text-primary)]">
            All Posts
          </p>
          <span className="text-xs text-[var(--color-text-muted)] bg-[var(--color-surface-alt)] px-2.5 py-1 rounded-full">
            0 posts
          </span>
        </div>
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-14 h-14 rounded-2xl bg-[var(--color-surface-alt)] flex items-center justify-center text-[var(--color-text-muted)]">
            <FileText size={28} />
          </div>
          <div className="text-center">
            <p className="font-semibold text-[var(--color-text-primary)]">
              No posts yet
            </p>
            <p className="text-sm text-[var(--color-text-muted)] mt-1 max-w-sm">
              Blog management is scaffolded and ready. Full CRUD will be enabled
              in Phase 2.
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
