import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Mail, Users, LayoutTemplate, Send } from "lucide-react";

export const metadata: Metadata = { title: "Email Marketing — Admin" };

const CAMPAIGN_STEPS = [
  {
    step: "1",
    icon: <Users size={20} />,
    title: "Select Audience",
    description: "Choose which leads or segments to target for this campaign.",
    disabled: true,
  },
  {
    step: "2",
    icon: <LayoutTemplate size={20} />,
    title: "Build Campaign",
    description: "Write your email subject and body using the campaign builder.",
    disabled: true,
  },
  {
    step: "3",
    icon: <Send size={20} />,
    title: "Send",
    description: "Review and send to your selected audience.",
    disabled: true,
  },
];

export default function EmailMarketingPage() {
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[var(--color-brand-blue)] font-display">
            Email Marketing
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Create and send targeted email campaigns to your leads.
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Mail size={16} />}
          id="email-new-campaign"
          disabled
          title="Coming in Phase 2"
        >
          New Campaign
        </Button>
      </div>

      {/* Phase 2 notice */}
      <div className="card p-5 flex items-start gap-3 border-[var(--color-brand-yellow)]/40 bg-[var(--color-brand-yellow)]/5">
        <span className="text-xl">📧</span>
        <div>
          <p className="text-sm font-semibold text-[var(--color-brand-blue)]">
            Email Marketing — Phase 2 Feature
          </p>
          <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
            The campaign builder, audience selector, and send infrastructure will
            be fully implemented in Phase 2. The structure is scaffolded and
            ready below.
          </p>
        </div>
      </div>

      {/* Campaign Builder Scaffold */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {CAMPAIGN_STEPS.map((step) => (
          <div
            key={step.step}
            className="card p-6 flex flex-col gap-4 opacity-60 select-none"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--color-surface-alt)] flex items-center justify-center text-[var(--color-text-muted)]">
                {step.icon}
              </div>
              <span className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider">
                Step {step.step}
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-[var(--color-brand-blue)] font-display">
                {step.title}
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-1 leading-relaxed">
                {step.description}
              </p>
            </div>
            <Button variant="outline" size="sm" disabled className="w-full mt-auto">
              {step.title}
            </Button>
          </div>
        ))}
      </div>

      {/* Send button - disabled in Phase 1 */}
      <div className="flex justify-end">
        <Button
          variant="secondary"
          size="lg"
          leftIcon={<Send size={16} />}
          id="email-send-campaign"
          disabled
          title="Not available in Phase 1"
          className="opacity-40 cursor-not-allowed"
        >
          Send Campaign
        </Button>
      </div>
    </div>
  );
}
