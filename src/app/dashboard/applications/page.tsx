import type { Metadata } from "next";
import ApplicationTracker from "@/components/dashboard/ApplicationTracker";

export const metadata: Metadata = { title: "Applications" };

// Header, overview, board/list and dialogs all live in the (client) tracker
export default function ApplicationsPage() {
  return <ApplicationTracker />;
}
