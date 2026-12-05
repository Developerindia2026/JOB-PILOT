import type { Metadata } from "next";
import { BellRing, CalendarClock, Clock, Mail, Plus, Trash2 } from "lucide-react";
import Toggle from "@/components/dashboard/Toggle";
import { Badge, Card, PageHeader, btnBrand, btnSecondary } from "@/components/dashboard/ui";

// No data source yet: these stay empty until they are loaded from the database
const JOB_ALERTS: { id: string; name: string; query: string; frequency: string; newCount: number; active: boolean }[] = [];
const REMINDERS: { id: string; type: string; title: string; when: string }[] = [];

export const metadata: Metadata = { title: "Alerts & reminders" };

const REMINDER_TONE = { Interview: "violet", "Follow-up": "sky", Deadline: "amber", Offer: "green" } as const;

const PREFERENCES = [
  { label: "New matching jobs", hint: "When saved searches find new roles", email: true, app: true },
  { label: "Application reminders", hint: "Follow-ups and next steps", email: true, app: true },
  { label: "Interview reminders", hint: "24 hours and 1 hour before", email: true, app: true },
  { label: "Job closing dates", hint: "2 days before a saved job closes", email: false, app: true },
  { label: "Weekly summary", hint: "Your progress every Monday", email: true, app: false },
];

export default function AlertsPage() {
  return (
    <>
      <PageHeader
        title="Alerts & reminders"
        description="Saved searches that watch for new jobs, plus reminders so nothing slips through."
        actions={
          <button className={btnBrand}>
            <Plus size={16} /> New job alert
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* ---------- Saved search alerts ---------- */}
        <Card title="Job alerts" description="Scheduled searches across all sources" className="xl:col-span-2">
          {JOB_ALERTS.length === 0 && <p className="text-sm text-slate-400">No job alerts yet.</p>}
          <ul className="space-y-3">
            {JOB_ALERTS.map((a) => (
              <li key={a.id} className="flex flex-col gap-4 rounded-xl border border-white/10 p-4 sm:flex-row sm:items-center">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-500/10 text-indigo-300">
                  <BellRing size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 font-semibold text-white">
                    {a.name} {a.active && a.newCount > 0 && <Badge tone="green">{a.newCount} new</Badge>}
                  </p>
                  <p className="text-sm text-slate-400">{a.query}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <Clock size={12} /> {a.frequency}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Toggle defaultOn={a.active} label={`Toggle ${a.name}`} />
                  <button aria-label={`Delete ${a.name}`} className="p-2 text-slate-500 hover:text-rose-400">
                    <Trash2 size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        {/* ---------- Reminders ---------- */}
        <Card
          title="Upcoming reminders"
          action={
            <button className="text-sm font-medium text-indigo-300 hover:text-white" aria-label="Add reminder">
              <Plus size={18} />
            </button>
          }
        >
          {REMINDERS.length === 0 && <p className="text-sm text-slate-400">No reminders yet.</p>}
          <ul className="space-y-4">
            {REMINDERS.map((r) => (
              <li key={r.id} className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/5 text-slate-300">
                  <CalendarClock size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-white">{r.title}</p>
                  <p className="text-xs text-slate-400">{r.when}</p>
                </div>
                <Badge tone={REMINDER_TONE[r.type as keyof typeof REMINDER_TONE]}>{r.type}</Badge>
              </li>
            ))}
          </ul>
        </Card>

        {/* ---------- Notification preferences ---------- */}
        <Card title="Notification preferences" description="Choose how you hear about each event" className="xl:col-span-3">
          <div className="-mx-5 overflow-x-auto sm:-mx-6">
            <table className="w-full min-w-[520px] text-sm">
              <thead className="text-xs tracking-wider text-slate-500 uppercase">
                <tr>
                  <th className="px-5 pb-3 text-left font-medium sm:px-6">Event</th>
                  <th className="px-5 pb-3 font-medium sm:px-6">
                    <span className="inline-flex items-center gap-1">
                      <Mail size={12} /> Email
                    </span>
                  </th>
                  <th className="px-5 pb-3 font-medium sm:px-6">
                    <span className="inline-flex items-center gap-1">
                      <BellRing size={12} /> In-app
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {PREFERENCES.map((p) => (
                  <tr key={p.label}>
                    <td className="px-5 py-4 sm:px-6">
                      <p className="font-medium text-white">{p.label}</p>
                      <p className="text-xs text-slate-400">{p.hint}</p>
                    </td>
                    <td className="px-5 py-4 text-center sm:px-6">
                      <Toggle defaultOn={p.email} label={`${p.label} by email`} />
                    </td>
                    <td className="px-5 py-4 text-center sm:px-6">
                      <Toggle defaultOn={p.app} label={`${p.label} in app`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex justify-end">
            <button className={btnSecondary}>Save preferences</button>
          </div>
        </Card>
      </div>
    </>
  );
}
