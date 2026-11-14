import { Compass } from "lucide-react";
import Link from "next/link";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <div className="space-y-6">
      <PageHeader
        tag="HTTP 404 · Not Found"
        icon={Compass}
        title="Requested Portal Page Not Found"
        description="The requested portal route does not exist or has moved within the BIS AI Standards Engine navigation."
      />
      <EmptyState
        icon={Compass}
        title="Navigate to an Active Module"
        hint="Available modules include Overview, Search & AI Advisory, Procurement Compliance, Tender Analysis, Indian Standards Catalogue, Dashboard, Reports Register, Help, About, and Disclaimer."
        action={
          <div className="flex flex-wrap justify-center gap-2">
            <Button asChild>
              <Link href="/">Return to Portal Overview</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/standards">Browse Standards Catalogue</Link>
            </Button>
          </div>
        }
      />
    </div>
  );
}
