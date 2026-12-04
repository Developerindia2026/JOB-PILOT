import type { Metadata } from "next";
import AssistantChat from "@/components/dashboard/AssistantChat";

export const metadata: Metadata = { title: "AI assistant" };

// Full-height chat (Gemini-style), so no page header here
export default function AssistantPage() {
  return <AssistantChat />;
}
