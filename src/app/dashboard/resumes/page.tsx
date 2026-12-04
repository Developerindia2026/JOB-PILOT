import type { Metadata } from "next";
import ResumeManager from "@/components/dashboard/ResumeManager";
import { PageHeader } from "@/components/dashboard/ui";

export const metadata: Metadata = { title: "Resumes" };

export default function ResumesPage() {
  return (
    <>
      <PageHeader title="Resumes" description="Upload, analyse and manage multiple resume versions for different roles." />
      <ResumeManager />
    </>
  );
}
