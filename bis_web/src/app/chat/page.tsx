import { MessageSquare } from "lucide-react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ChatPanel } from "@/components/chat-panel";
import { PageHeader } from "@/components/page-header";

export default function ChatPage() {
  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: "Guided Assistant" }]} />
      <PageHeader
        icon={MessageSquare}
        tag="Grounded Q&A"
        title="Guided Procurement Standards Assistant"
        description="Ask multi-turn questions about procurement requirements, BIS specifications, and test criteria. Every response verifies IS designations against the indexed corpus before rendering citations."
      />
      <ChatPanel />
    </div>
  );
}
