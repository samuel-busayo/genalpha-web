import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard — GenAlpha Admin" };

const STATS = [
  {
    label: "Total Leads",
    value: "142",
    icon: "group",
    trend: "+12%",
    color: "bg-blue-500"
  },
  {
    label: "Blog Posts",
    value: "24",
    icon: "article",
    trend: "+2",
    color: "bg-amber-500"
  },
  {
    label: "Software Assets",
    value: "08",
    icon: "hard_drive",
    trend: "Stable",
    color: "bg-emerald-500"
  },
  {
    label: "Campaigns Sent",
    value: "12",
    icon: "mail",
    trend: "+5%",
    color: "bg-purple-500"
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-xl animate-fade-in p-8 md:p-12">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-xl">
        <div className="space-y-base">
          <h2 className="font-display text-display-lg text-brand-blue leading-tight">Welcome back, Admin 👋</h2>
          <p className="text-on-surface-variant text-body-lg">Monitoring the GenAlpha EdTech ecosystem in real-time.</p>
        </div>
        <div className="flex gap-md">
          <button className="px-lg py-md bg-white border-2 border-outline-variant rounded-2xl text-md font-black text-brand-blue shadow-sm hover:bg-surface-container-low transition-all">
            Download Report
          </button>
          <button className="px-lg py-md bg-brand-blue text-white rounded-2xl text-md font-black shadow-xl hover:scale-105 transition-all">
            New Campaign
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {STATS.map((stat, i) => (
          <div key={i} className="bg-white p-xl rounded-[2rem] border border-outline-variant shadow-sm hover:shadow-xl transition-all group">
            <div className="flex justify-between items-start mb-lg">
              <div className={`p-base ${stat.color}/10 rounded-2xl group-hover:scale-110 transition-transform`}>
                <span className={`material-symbols-outlined ${stat.color.replace('bg-', 'text-')} text-4xl font-black`}>{stat.icon}</span>
              </div>
              <span className="text-[12px] font-black text-on-surface-variant bg-surface-container px-3 py-1.5 rounded-full border border-outline-variant">{stat.trend}</span>
            </div>
            <p className="text-on-surface-variant font-black uppercase tracking-widest text-xs mb-xs">{stat.label}</p>
            <p className="font-display text-display-lg text-brand-blue">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Activity Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-xl">
        <div className="xl:col-span-2 bg-white rounded-[2.5rem] border border-outline-variant shadow-sm p-xl md:p-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md mb-xl">
            <h3 className="font-display text-h1 text-brand-blue leading-tight">Engagement Overview</h3>
            <div className="flex gap-lg">
              <div className="flex items-center gap-base">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-sm text-on-surface-variant font-black uppercase tracking-widest">Leads</span>
              </div>
              <div className="flex items-center gap-base">
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <span className="text-sm text-on-surface-variant font-black uppercase tracking-widest">Blogs</span>
              </div>
            </div>
          </div>
          {/* Placeholder for Chart */}
          <div className="h-[400px] bg-surface-container-low rounded-3xl flex items-center justify-center border-2 border-dashed border-outline-variant">
            <p className="text-on-surface-variant text-body-lg font-black italic opacity-30">Interactive metrics visualization scheduled for Phase 2</p>
          </div>
        </div>

        <div className="bg-brand-blue rounded-[2.5rem] p-xl md:p-12 text-white relative overflow-hidden shadow-2xl flex flex-col justify-between">
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-secondary-container/10 rounded-full blur-[80px]"></div>
          <div>
            <h3 className="font-display text-h1 mb-xl relative z-10 leading-tight">Quick <br /> Actions</h3>
            <div className="space-y-md relative z-10">
              {[
                { icon: "add_circle", label: "Create Blog Post" },
                { icon: "upload", label: "Upload Software" },
                { icon: "send", label: "Mass Email" },
                { icon: "settings", label: "System Settings" }
              ].map((action, i) => (
                <button key={i} className="w-full flex items-center gap-md p-lg bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/10 group">
                  <span className="material-symbols-outlined text-secondary-container text-3xl group-hover:rotate-12 transition-transform">{action.icon}</span>
                  <span className="font-black text-md uppercase tracking-widest">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-xl pt-xl border-t border-white/10 relative z-10">
            <p className="text-white/40 text-xs font-black uppercase tracking-widest">GenAlpha Admin Suite v1.0</p>
          </div>
        </div>
      </div>

      {/* Infrastructure Notice */}
      <div className="bg-surface-container border border-outline-variant rounded-[2.5rem] p-xl md:p-16 flex flex-col md:flex-row items-start gap-xl">
        <div className="w-20 h-20 bg-secondary-container/10 rounded-3xl flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-secondary-container text-5xl font-black">rocket_launch</span>
        </div>
        <div className="space-y-base">
          <p className="font-display text-h1 text-brand-blue leading-tight">Phase 1 Architecture Active</p>
          <p className="text-on-surface-variant text-body-lg leading-relaxed max-w-4xl">
            Core authentication and structural foundations are live. Database RLS policies and admin seeding scripts are fully operational. Advanced management modules are scheduled for Phase 2 implementation.
          </p>
        </div>
      </div>
    </div>
  );
}
