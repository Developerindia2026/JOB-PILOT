import type { Metadata } from "next";
import { Mail, ShieldCheck, Trash2 } from "lucide-react";
import Toggle from "@/components/dashboard/Toggle";
import { Badge, Card, PageHeader, btnSecondary, inputClass, labelClass } from "@/components/dashboard/ui";

// No data source yet: filled in once the account is loaded from the database
const USER = { email: "" };

export const metadata: Metadata = { title: "Settings" };

// Third-party connections (OAuth flows are wired in the backend phase)
const CONNECTIONS = [
  { name: "Google sign-in", detail: USER.email, connected: true },
  { name: "Gmail (send approved emails)", detail: "Required to send emails from JobPilot", connected: false },
];

const PRIVACY = [
  { label: "Hide current salary from AI drafts", on: true },
  { label: "Allow anonymous usage analytics", on: false },
];

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Manage your account, connected services and privacy." />

      <div className="mx-auto max-w-4xl space-y-6">
        {/* ---------- Password ---------- */}
        <Card title="Password" description="Use at least 8 characters with a mix of letters, numbers and symbols.">
          {/* TODO: submit to the change-password endpoint */}
          <form className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {["Current password", "New password", "Confirm new password"].map((l) => (
              <label key={l} className="block">
                <span className={labelClass}>{l}</span>
                <input type="password" autoComplete={l === "Current password" ? "current-password" : "new-password"} className={inputClass} />
              </label>
            ))}
            <div className="sm:col-span-3">
              <button type="submit" className={btnSecondary}>
                Update password
              </button>
            </div>
          </form>
        </Card>

        {/* ---------- Connected accounts ---------- */}
        <Card title="Connected accounts">
          <ul className="divide-y divide-white/5">
            {CONNECTIONS.map((c) => (
              <li key={c.name} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/5">
                  <Mail size={18} className="text-indigo-300" />
                </span>
                <div className="flex-1">
                  <p className="font-medium text-white">{c.name}</p>
                  <p className="text-sm text-slate-400">{c.detail}</p>
                </div>
                {c.connected ? (
                  <div className="flex items-center gap-3">
                    <Badge tone="green">Connected</Badge>
                    <button className="text-sm text-slate-400 hover:text-white">Disconnect</button>
                  </div>
                ) : (
                  <button className={btnSecondary}>Connect</button>
                )}
              </li>
            ))}
          </ul>
        </Card>

        {/* ---------- Privacy ---------- */}
        <Card title="Privacy">
          <ul className="space-y-4">
            {PRIVACY.map((p) => (
              <li key={p.label} className="flex items-center justify-between gap-4">
                <span className="text-sm text-slate-300">{p.label}</span>
                <Toggle defaultOn={p.on} label={p.label} />
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={14} className="text-emerald-400" /> Resumes are stored privately and only you can access them.
          </p>
        </Card>

        {/* ---------- Danger zone ---------- */}
        <Card title="Danger zone">
          <div className="flex flex-col gap-4 rounded-xl border border-rose-500/30 bg-rose-500/[0.05] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium text-rose-200">Delete account</p>
              <p className="text-sm text-slate-400">Permanently delete your account and all associated data. This can&apos;t be undone.</p>
            </div>
            <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-500/40 px-4 py-2.5 text-sm font-semibold text-rose-300 hover:bg-rose-500/10">
              <Trash2 size={16} /> Delete account
            </button>
          </div>
        </Card>
      </div>
    </>
  );
}
