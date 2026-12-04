import type { Metadata } from "next";
import EmailComposer from "@/components/dashboard/EmailComposer";
import { PageHeader } from "@/components/dashboard/ui";

export const metadata: Metadata = { title: "AI emails" };

export default function EmailsPage() {
  return (
    <>
      <PageHeader
        title="Your application email"
        description="Write it once. Company and designation are filled in automatically every time you apply."
      />
      <EmailComposer />
    </>
  );
}
