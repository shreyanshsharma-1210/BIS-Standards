import { AlertTriangle, ExternalLink, Scale, ShieldAlert } from "lucide-react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DisclaimerPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Disclaimer & Policy" }]} />

      <PageHeader
        tag="Governance & Policy"
        icon={ShieldAlert}
        title="Academic Disclaimer, Corpus Scope & Regulatory Policy"
        description="Important legal, dataset, and AI-output limitations governing this B.Tech Major Project decision-support prototype."
      />

      <Alert variant="warning">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Non-Official Status Declaration</AlertTitle>
        <AlertDescription>
          Academic project prototype. Not an official BIS or Government of India portal. Refer to
          official BIS publications and Gazette notifications for authoritative information.
        </AlertDescription>
      </Alert>

      <div className="space-y-4">
        <Card className="border-ux4g-neutral-200 bg-white">
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="flex items-center gap-2 text-sm font-bold text-ux4g-neutral-900">
              <Scale className="h-4 w-4 text-ux4g-primary-600" aria-hidden="true" />
              1. Corpus Scope &amp; Non-Exhaustive Coverage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-4 text-xs leading-relaxed text-ux4g-neutral-700 sm:text-sm">
            <p>
              The indexed local corpus comprises a curated partition of publicly sourced Bureau of
              Indian Standards records across 16 technical divisions alongside chunked passage
              text. Absence of an IS standard from this repository does not imply withdrawal or
              inapplicability in actual public procurement.
            </p>
          </CardContent>
        </Card>

        <Card className="border-ux4g-neutral-200 bg-white">
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="text-sm font-bold text-ux4g-neutral-900">
              2. Quality Control Order (QCO) Evidence States
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-4 text-xs leading-relaxed text-ux4g-neutral-700 sm:text-sm">
            <p>
              Mandatory QCO indicators are surfaced strictly from a curated offline JSON table
              classified by audit evidence states (<span className="font-mono">VERIFIED</span>,{" "}
              <span className="font-mono">SUPERSEDED_OR_CHANGED</span>,{" "}
              <span className="font-mono">NOT_APPLICABLE</span>,{" "}
              <span className="font-mono">NOT_FOUND</span>,{" "}
              <span className="font-mono">AMBIGUOUS</span>). Because QCO Gazette notifications are
              amended frequently by concerned Ministries, legal verification against{" "}
              <a
                href="https://www.bis.gov.in/"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-0.5 font-semibold text-ux4g-primary-700 underline"
              >
                bis.gov.in
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>{" "}
              and DPIIT portals is mandatory before issuing tenders or certifying goods.
            </p>
          </CardContent>
        </Card>

        <Card className="border-ux4g-neutral-200 bg-white">
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="text-sm font-bold text-ux4g-neutral-900">
              3. AI Advisory vs. Deterministic Clause Verification
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-4 text-xs leading-relaxed text-ux4g-neutral-700 sm:text-sm">
            <p>
              Optional language model summaries are constrained strictly to retrieved context and
              checked by deterministic post-generation citation validators. Numeric compliance checks
              use Python unit normalization rules and enforce{" "}
              <span className="font-mono font-semibold">UNKNOWN != PASS</span> whenever an
              engineering requirement cannot be confirmed directly from indexed evidence.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
