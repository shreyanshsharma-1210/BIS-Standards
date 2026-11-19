"use client";

import {
  Download,
  FileSpreadsheet,
  FileText,
  History,
  Info,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import {
  downloadGapReportPdf,
  downloadReportDocx,
  downloadReportPdf,
  downloadTenderReportDocx,
  downloadTenderReportPdf,
} from "@/lib/api";
import {
  clearSessionRegister,
  loadSessionRegister,
  type SessionAnalysisRecord,
} from "@/lib/history";

export default function ReportsPage() {
  const [records, setRecords] = React.useState<SessionAnalysisRecord[]>([]);
  const [exportBusy, setExportBusy] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    setRecords(loadSessionRegister());
  }, []);

  async function handleExport(record: SessionAnalysisRecord, format: "docx" | "pdf" | "html") {
    setExportBusy(`${record.id}-${format}`);
    setError(null);
    try {
      if (record.kind === "recommendation" && record.recommendationPayload) {
        if (format === "docx") await downloadReportDocx(record.recommendationPayload);
        else await downloadReportPdf(record.recommendationPayload);
      } else if (record.kind === "tender" && record.tenderPayload) {
        if (format === "docx") await downloadTenderReportDocx(record.tenderPayload);
        else await downloadTenderReportPdf(record.tenderPayload);
      } else if (record.kind === "compliance" && record.compliancePayload) {
        await downloadGapReportPdf(
          record.compliancePayload.product,
          record.compliancePayload.standards,
        );
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Report download failed.");
    } finally {
      setExportBusy(null);
    }
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Session Reports Register" }]} />

      <PageHeader
        tag="Export Register"
        icon={FileSpreadsheet}
        title="Session Analysis & Export Register"
        description="Inspect actual analyses executed in this browser session and re-export formatted DOCX, PDF, or HTML compliance deliverables."
      >
        {records.length > 0 ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              clearSessionRegister();
              setRecords([]);
            }}
            className="gap-1.5 text-xs"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear Session Register
          </Button>
        ) : null}
      </PageHeader>

      <Alert variant="info">
        <Info className="h-4 w-4" />
        <AlertTitle>Authentic Execution Register (No Synthetic History)</AlertTitle>
        <AlertDescription>
          This register lists only live runs executed during your browser session across Standards
          Search, Procurement Compliance Evaluation, and Tender Analysis.
        </AlertDescription>
      </Alert>

      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Export Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      {records.length === 0 ? (
        <EmptyState
          icon={History}
          title="No analyses recorded in this browser session yet"
          hint="Run a search recommendation, a procurement compliance evaluation, or a tender document analysis to log results and export formatted reports here."
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Button asChild size="sm" className="bg-ux4g-primary-600 text-white hover:bg-ux4g-primary-700">
                <Link href="/search">Run Search Recommendation</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/compliance">Run Compliance Check</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/upload">Analyse Tender Document</Link>
              </Button>
            </div>
          }
        />
      ) : (
        <Card className="border-ux4g-neutral-200 bg-white">
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="text-sm font-bold text-ux4g-neutral-900">
              Executed Analyses ({records.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-100 font-semibold text-ux4g-neutral-700">
                    <th className="px-3 py-2.5">Run ID / Timestamp</th>
                    <th className="px-3 py-2.5">Workflow</th>
                    <th className="px-3 py-2.5">Subject &amp; Scope</th>
                    <th className="px-3 py-2.5">Outcome</th>
                    <th className="px-3 py-2.5">Export</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ux4g-neutral-200">
                  {records.map((rec) => (
                    <tr key={rec.id} className="hover:bg-ux4g-primary-50/40">
                      <td className="px-3 py-2.5 align-top whitespace-nowrap">
                        <p className="font-mono font-bold text-ux4g-primary-700">{rec.id}</p>
                        <p className="text-[11px] text-ux4g-neutral-600">
                          {new Date(rec.createdAt).toLocaleString()}
                        </p>
                      </td>
                      <td className="px-3 py-2.5 align-top">
                        <Badge variant="outline" className="capitalize">
                          {rec.kind}
                        </Badge>
                      </td>
                      <td className="px-3 py-2.5 align-top">
                        <p className="font-semibold text-ux4g-neutral-900">{rec.title}</p>
                        <p className="text-[11px] text-ux4g-neutral-600">{rec.subtitle}</p>
                      </td>
                      <td className="px-3 py-2.5 align-top">
                        <Badge variant="muted">{rec.statusLabel}</Badge>
                      </td>
                      <td className="px-3 py-2.5 align-top whitespace-nowrap">
                        {rec.kind === "compliance" ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => void handleExport(rec, "html")}
                            disabled={exportBusy === `${rec.id}-html`}
                            className="h-7 gap-1 px-2 text-xs"
                          >
                            <Download className="h-3 w-3" aria-hidden="true" />
                            HTML Gap Report
                          </Button>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => void handleExport(rec, "docx")}
                              disabled={exportBusy === `${rec.id}-docx`}
                              className="h-7 gap-1 px-2 text-xs"
                            >
                              <FileText className="h-3 w-3" aria-hidden="true" />
                              DOCX
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => void handleExport(rec, "pdf")}
                              disabled={exportBusy === `${rec.id}-pdf`}
                              className="h-7 gap-1 px-2 text-xs"
                            >
                              <Download className="h-3 w-3" aria-hidden="true" />
                              PDF
                            </Button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
