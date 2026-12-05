import type { Metadata } from "next";
import ProfileForm from "@/components/dashboard/ProfileForm";
import { PageHeader, Progress } from "@/components/dashboard/ui";

// No data source yet: filled in once the profile is loaded from the database
const USER = { name: "", initials: "", designation: "", email: "", profileCompletion: 0 };

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <>
      <PageHeader title="Profile" description="Keep your profile up to date — it powers your job matches and AI drafts." />

      {/* Profile header */}
      <div className="mb-6 flex flex-col gap-5 rounded-2xl border border-white/10 bg-ink-900/60 p-5 sm:flex-row sm:items-center sm:p-6">
        <span className="bg-brand grid size-16 shrink-0 place-items-center rounded-2xl text-xl font-bold">{USER.initials}</span>
        <div className="flex-1">
          <p className="text-lg font-semibold text-white">{USER.name}</p>
          <p className="text-sm text-slate-400">
            {[USER.designation, USER.email].filter(Boolean).join(" · ")}
          </p>
        </div>
        <div className="sm:w-56">
          <div className="mb-2 flex justify-between text-sm">
            <span className="text-slate-400">Profile strength</span>
            <span className="font-semibold text-white">{USER.profileCompletion}%</span>
          </div>
          <Progress value={USER.profileCompletion} />
        </div>
      </div>

      <ProfileForm />
    </>
  );
}
