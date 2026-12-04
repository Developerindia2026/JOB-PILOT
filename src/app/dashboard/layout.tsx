import type { Metadata } from "next";
import Shell from "@/components/dashboard/Shell";

// Private app area — keep it out of search results
export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s · JobPilot" },
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
