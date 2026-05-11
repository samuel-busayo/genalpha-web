import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Download Center | GenAlpha EdTech",
  description:
    "Download GenAlpha EdTech software products — school management systems, setup guides, and more.",
};

const DOWNLOADS = [
  {
    name: "GenAlpha School Suite v1.0",
    version: "1.0.0",
    size: "64.2 MB",
    description: "Full school management system installer for Windows. Includes setup wizard and documentation.",
    available: false,
    icon: "hard_drive"
  },
  {
    name: "GenAlpha CBT App (Local Node)",
    version: "2.1.4",
    size: "128.5 MB",
    description: "Offline assessment node for local school networks. Supports thousands of concurrent students.",
    available: false,
    icon: "quiz"
  }
];

export default function DownloadsPage() {
  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden min-h-screen">
      {/* Header */}
      <section className="relative py-xl bg-surface-container border-b border-outline-variant overflow-hidden">
        <div className="max-w-4xl mx-auto px-margin text-center py-12">
          <p className="text-secondary-container font-label-caps mb-base tracking-[0.2em]">RESOURCE HUB</p>
          <h1 className="text-display font-display text-brand-blue mb-md">Download Center</h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Secure, verified, and ready-to-deploy software assets for your institution.
          </p>
        </div>
      </section>

      {/* Downloads Section */}
      <section className="py-section-gap max-w-5xl mx-auto px-margin">
        <div className="space-y-xl">
          {/* Security Banner */}
          <div className="glass-card p-xl rounded-[2rem] flex items-start gap-lg border border-secondary-container/20 bg-secondary-container/5">
            <div className="p-base bg-secondary-container/10 rounded-2xl shrink-0">
              <span className="material-symbols-outlined text-secondary-container text-4xl font-black">verified_user</span>
            </div>
            <div>
              <h4 className="font-display text-h3 text-brand-blue mb-base">Digitally Signed Assets</h4>
              <p className="text-on-surface-variant text-body-lg leading-relaxed">
                All software downloads are digitally signed and verified by GenAlpha EdTech
                Solution Ltd. If you purchased a license, contact us to receive your
                activation key.
              </p>
            </div>
          </div>

          {/* List */}
          <div className="grid grid-cols-1 gap-gutter">
            {DOWNLOADS.map((item, i) => (
              <div key={i} className="glass-card p-xl rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-xl border border-outline-variant hover:shadow-lg transition-all group">
                <div className="flex items-start gap-lg">
                  <div className="w-20 h-20 bg-surface-container-low rounded-2xl flex items-center justify-center border border-outline-variant shrink-0 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-secondary-container text-4xl font-black">{item.icon}</span>
                  </div>
                  <div className="space-y-base">
                    <h3 className="font-display text-h2 text-brand-blue leading-tight">{item.name}</h3>
                    <div className="flex gap-md">
                      <span className="text-[12px] font-black text-on-surface-variant uppercase tracking-widest bg-surface-container px-3 py-1 rounded-full border border-outline-variant">VERSION {item.version}</span>
                      <span className="text-[12px] font-black text-on-surface-variant uppercase tracking-widest bg-surface-container px-3 py-1 rounded-full border border-outline-variant">{item.size}</span>
                    </div>
                    <p className="text-on-surface-variant text-body-lg leading-relaxed max-w-xl">{item.description}</p>
                  </div>
                </div>
                <div className="w-full md:w-auto">
                  {item.available ? (
                    <button className="w-full md:w-auto px-xl py-lg bg-primary-container text-white font-display font-black text-h3 rounded-xl hover:scale-[1.02] shadow-xl transition-all flex items-center justify-center gap-base">
                      <span className="material-symbols-outlined font-black">download</span>
                      Download Now
                    </button>
                  ) : (
                    <Link href="/contact" className="w-full md:w-auto">
                      <button className="w-full md:w-auto px-xl py-lg border-2 border-outline-variant text-brand-blue font-display font-black text-h3 rounded-xl hover:bg-surface-container-low transition-all">
                        Join Waitlist
                      </button>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-xl p-lg bg-surface-container-low rounded-3xl border border-outline-variant">
          <p className="text-on-surface-variant text-body-lg">
            Looking for legacy versions or detailed technical documentation?{" "}
            <Link href="/contact" className="text-brand-blue font-black hover:underline underline-offset-4">
              Contact Support &rarr;
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
