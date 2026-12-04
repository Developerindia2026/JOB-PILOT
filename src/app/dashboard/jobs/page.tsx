import type { Metadata } from "next";
import Link from "next/link";
import { BellRing } from "lucide-react";
import JobSearch from "@/components/dashboard/JobSearch";
import { PageHeader, btnSecondary } from "@/components/dashboard/ui";

export const metadata: Metadata = { title: "Job discovery" };

export default function JobsPage() {
  return (
    <>
      <PageHeader
        title="Job discovery"
        description="Fresh, de-duplicated jobs from every source — ranked by how well you match."
        actions={
          <Link href="/dashboard/alerts" className={btnSecondary}>
            <BellRing size={16} /> Save as alert
          </Link>
        }
      />
      <JobSearch />
    </>
  );
}
