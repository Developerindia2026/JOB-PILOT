import type { Metadata } from "next";
import { CalendarCheck, MessageSquareReply, Send, Trophy } from "lucide-react";
import { BarChart, HBarChart, LineChart } from "@/components/dashboard/charts";
import { Card, CompanyLogo, PageHeader, StatCard } from "@/components/dashboard/ui";

type Point = { label: string; value: number };

// No data source yet: these stay empty until they are loaded from the database
const ANALYTICS: {
  weeklyApplications: Point[];
  responseRate: Point[];
  funnel: Point[];
  topSkills: Point[];
  sources: Point[];
  companies: { name: string; openings: number }[];
} = { weeklyApplications: [], responseRate: [], funnel: [], topSkills: [], sources: [], companies: [] };

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  const [applied = 0, responded = 0, interviewed = 0, offers = 0] = ANALYTICS.funnel.map((f) => f.value);
  const pct = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 100)}%` : "0%");

  return (
    <>
      <PageHeader title="Analytics" description="Your job search performance over the last 8 weeks — based on your recorded activity." />

      {/* ---------- KPIs ---------- */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Applications sent" value={applied} hint="Last 8 weeks" icon={Send} />
        <StatCard label="Response rate" value={pct(responded, applied)} hint={`${responded} of ${applied} responded`} icon={MessageSquareReply} />
        <StatCard label="Interview conversion" value={pct(interviewed, applied)} hint={`${interviewed} interviews`} icon={CalendarCheck} />
        <StatCard label="Offers" value={offers} hint={`${pct(offers, interviewed)} of interviews`} icon={Trophy} />
      </div>

      {/* ---------- Charts ---------- */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card title="Applications per week">
          <BarChart data={ANALYTICS.weeklyApplications} />
        </Card>
        <Card title="Response rate by week">
          <LineChart data={ANALYTICS.responseRate} unit="%" />
        </Card>
        <Card title="Application funnel" description="Where applications progress or drop off">
          <HBarChart data={ANALYTICS.funnel} />
        </Card>
        <Card title="Most requested skills" description="Share of your matching jobs that ask for each skill">
          <HBarChart data={ANALYTICS.topSkills} unit="%" />
        </Card>
        <Card title="Jobs discovered by source">
          <HBarChart data={ANALYTICS.sources} />
        </Card>
        <Card title="Most active companies" description="Open roles matching your profile">
          <ul className="divide-y divide-white/5">
            {ANALYTICS.companies.map((c, i) => (
              <li key={c.name} className="flex items-center gap-4 py-3">
                <span className="w-5 text-sm text-slate-500">{i + 1}</span>
                <CompanyLogo name={c.name} size="size-9" />
                <span className="flex-1 font-medium text-white">{c.name}</span>
                <span className="text-sm text-slate-400">{c.openings} openings</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
