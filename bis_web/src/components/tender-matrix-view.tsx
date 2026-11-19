"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  HelpCircle,
  Layers,
  Lightbulb,
  ListFilter,
  Loader2,
  Scale,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  buildTenderReportExportPayload,
  downloadTenderReportDocx,
  downloadTenderReportPdf,
  normalizeTenderAnalysis,
  type TenderAnalysisResponse,
} from "@/lib/api";
import { formatMs } from "@/lib/format";
import { cn } from "@/lib/utils";

interface TenderMatrixViewProps {
  analysis: TenderAnalysisResponse;
}

export function TenderMatrixView({ analysis }: TenderMatrixViewProps) {
  const norm = React.useMemo(() => normalizeTenderAnalysis(analysis), [analysis]);

  const [activeTab, setActiveTab] = React.useState<"matrix" | "standards" | "clauses" | "risks">(
    "matrix",
  );
  const [statusFilter, setStatusFilter] = React.useState<string>("ALL");
  const [downloadingDocx, setDownloadingDocx] = React.useState(false);
  const [downloadingPdf, setDownloadingPdf] = React.useState(false);
  const [exportMessage, setExportMessage] = React.useState<string | null>(null);

  const handleDownloadDocx = async () => {
    try {
      setDownloadingDocx(true);
      setExportMessage(null);
      const filename = await downloadTenderReportDocx(buildTenderReportExportPayload(analysis));
      setExportMessage(`Downloaded ${filename}`);
    } catch {
      setExportMessage("Failed to export Word document. Please try again.");
    } finally {
      setDownloadingDocx(false);
    }
  };

  const handleDownloadPdf = async () => {
    try {
      setDownloadingPdf(true);
      setExportMessage(null);
      const filename = await downloadTenderReportPdf(buildTenderReportExportPayload(analysis));
      setExportMessage(`Downloaded ${filename}`);
    } catch {
      setExportMessage("Failed to export PDF document. Please try again.");
    } finally {
      setDownloadingPdf(false);
    }
  };

  const filteredEvaluations = React.useMemo(() => {
    if (statusFilter === "ALL") return norm.evaluations;
    return norm.evaluations.filter((e) => e.status === statusFilter);
  }, [norm.evaluations, statusFilter]);

  const scorePct = Math.round((norm.complianceScore || 0) * 100);

  const getStatusBadge = (status: string) => {
    switch (status.toUpperCase()) {
      case "COMPLIANT":
      case "FULLY COMPLIANT":
      case "PASS":
      case "APPLICABLE":
        return (
          <Badge variant="success" className="gap-1">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> {status}
          </Badge>
        );
      case "PARTIAL":
      case "MOSTLY COMPLIANT":
      case "PARTIALLY COMPLIANT":
      case "CANDIDATE":
        return (
          <Badge variant="warning" className="gap-1">
            <AlertTriangle className="h-3 w-3" aria-hidden="true" /> {status}
          </Badge>
        );
      case "NON_COMPLIANT":
      case "NON-COMPLIANT":
      case "FAIL":
        return (
          <Badge variant="destructive" className="gap-1">
            <XCircle className="h-3 w-3" aria-hidden="true" /> {status}
          </Badge>
        );
      case "NOT_APPLICABLE":
        return <Badge variant="muted">NOT APPLICABLE</Badge>;
      default:
        return (
          <Badge
            variant="muted"
            className="gap-1 border-ux4g-orange-300 bg-ux4g-orange-50 text-ux4g-orange-900"
          >
            <HelpCircle className="h-3 w-3 text-ux4g-orange-800" aria-hidden="true" />{" "}
            {status || "UNKNOWN"}
          </Badge>
        );
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk.toUpperCase()) {
      case "LOW":
        return (
          <span className="inline-flex items-center gap-1 rounded border border-ux4g-green-300 bg-ux4g-green-50 px-2 py-0.5 text-xs font-semibold text-ux4g-green-800">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" /> LOW RISK
          </span>
        );
      case "MEDIUM":
        return (
          <span className="inline-flex items-center gap-1 rounded border border-ux4g-orange-300 bg-ux4g-orange-50 px-2 py-0.5 text-xs font-semibold text-ux4g-orange-900">
            <AlertTriangle className="h-3 w-3" aria-hidden="true" /> MEDIUM RISK
          </span>
        );
      case "HIGH":
      case "CRITICAL":
        return (
          <span className="inline-flex items-center gap-1 rounded border border-ux4g-red-300 bg-ux4g-red-50 px-2 py-0.5 text-xs font-semibold text-ux4g-red-800">
            <ShieldAlert className="h-3 w-3" aria-hidden="true" /> {risk.toUpperCase()} RISK
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded border border-ux4g-neutral-300 bg-ux4g-neutral-100 px-2 py-0.5 text-xs font-semibold text-ux4g-neutral-800">
            <HelpCircle className="h-3 w-3" aria-hidden="true" /> {risk || "UNKNOWN"}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Executive Summary Card */}
      <Card className="border-ux4g-neutral-200 bg-white">
        <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 pb-4">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-ux4g-neutral-600">
                  Tender Compliance Assessment
                </span>
                {getStatusBadge(norm.overallGrade)}
                {getRiskBadge(norm.riskLevel)}
              </div>
              <CardTitle className="font-display text-xl font-bold text-ux4g-neutral-900">
                {norm.title}
              </CardTitle>
              {norm.productDescription ? (
                <CardDescription className="text-xs text-ux4g-neutral-700 sm:text-sm">
                  Product / Scope:{" "}
                  <strong className="text-ux4g-neutral-900">{norm.productDescription}</strong>
                  {norm.sector ? ` · Sector: ${norm.sector}` : ""}
                </CardDescription>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5"
                disabled={downloadingDocx}
                onClick={handleDownloadDocx}
              >
                {downloadingDocx ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <FileText className="h-4 w-4 text-ux4g-primary-600" aria-hidden="true" />
                )}
                <span>Word (.docx)</span>
              </Button>

              <Button
                size="sm"
                className="gap-1.5 bg-ux4g-primary-600 text-white hover:bg-ux4g-primary-700"
                disabled={downloadingPdf}
                onClick={handleDownloadPdf}
              >
                {downloadingPdf ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
                <span>PDF Report</span>
              </Button>
            </div>
          </div>

          {exportMessage ? (
            <p className="mt-2 text-xs font-medium text-ux4g-primary-700">{exportMessage}</p>
          ) : null}
        </CardHeader>

        <CardContent className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <div className="rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ux4g-neutral-600">
                Compliance Score
              </p>
              <p className="mt-0.5 font-display text-xl font-bold text-ux4g-primary-700">
                {scorePct}%
              </p>
            </div>
            <div className="rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ux4g-neutral-600">
                Clauses Parsed
              </p>
              <p className="mt-0.5 font-display text-xl font-bold text-ux4g-neutral-900">
                {norm.clauses.length}
              </p>
            </div>
            <div className="rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ux4g-neutral-600">
                Requirements
              </p>
              <p className="mt-0.5 font-display text-xl font-bold text-ux4g-neutral-900">
                {analysis.requirements?.length ?? norm.evaluations.length}
              </p>
            </div>
            <div className="rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ux4g-neutral-600">
                Standards Cited
              </p>
              <p className="mt-0.5 font-display text-xl font-bold text-ux4g-neutral-900">
                {norm.standardsAssessed.length || norm.detectedStandards.length}
              </p>
            </div>
            <div className="rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ux4g-neutral-600">
                Pages / Format
              </p>
              <p className="mt-0.5 font-display text-xl font-bold text-ux4g-neutral-900">
                {norm.pageCount}{" "}
                <span className="text-xs font-normal text-ux4g-neutral-600">
                  ({norm.sourceType})
                </span>
              </p>
            </div>
            <div className="rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ux4g-neutral-600">
                Processing Time
              </p>
              <p className="mt-0.5 font-display text-xl font-bold text-ux4g-neutral-900">
                {formatMs(norm.processingMs)}
              </p>
            </div>
          </div>

          {norm.gradeCappedBy ? (
            <Alert variant="warning">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <AlertTitle>Grade Cap Applied</AlertTitle>
              <AlertDescription className="text-xs">{norm.gradeCappedBy}</AlertDescription>
            </Alert>
          ) : null}

          {norm.summary ? (
            <div className="rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3.5 text-sm text-ux4g-neutral-800">
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-ux4g-neutral-600">
                Assessment Notes
              </p>
              <p className="whitespace-pre-line leading-relaxed">{norm.summary}</p>
            </div>
          ) : null}

          {norm.warnings.length > 0 ? (
            <Alert variant="warning">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <AlertTitle>Document Extraction Warnings</AlertTitle>
              <AlertDescription>
                <ul className="list-disc pl-4 text-xs">
                  {norm.warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          ) : null}
        </CardContent>
      </Card>

      {/* Navigation Tabs */}
      <div
        className="flex flex-wrap rounded-t-lg border border-b border-ux4g-neutral-200 bg-white px-2 pt-1"
        role="tablist"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "matrix"}
          onClick={() => setActiveTab("matrix")}
          className={cn(
            "flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm",
            activeTab === "matrix"
              ? "border-ux4g-primary-600 bg-ux4g-primary-50/60 text-ux4g-primary-700"
              : "border-transparent text-ux4g-neutral-600 hover:text-ux4g-neutral-900",
          )}
        >
          <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
          <span>Compliance Matrix ({norm.evaluations.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "standards"}
          onClick={() => setActiveTab("standards")}
          className={cn(
            "flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm",
            activeTab === "standards"
              ? "border-ux4g-primary-600 bg-ux4g-primary-50/60 text-ux4g-primary-700"
              : "border-transparent text-ux4g-neutral-600 hover:text-ux4g-neutral-900",
          )}
        >
          <Scale className="h-4 w-4" aria-hidden="true" />
          <span>Applicable &amp; QCO Standards ({norm.standardsAssessed.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "clauses"}
          onClick={() => setActiveTab("clauses")}
          className={cn(
            "flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm",
            activeTab === "clauses"
              ? "border-ux4g-primary-600 bg-ux4g-primary-50/60 text-ux4g-primary-700"
              : "border-transparent text-ux4g-neutral-600 hover:text-ux4g-neutral-900",
          )}
        >
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>Extracted Clauses ({norm.clauses.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "risks"}
          onClick={() => setActiveTab("risks")}
          className={cn(
            "flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm",
            activeTab === "risks"
              ? "border-ux4g-primary-600 bg-ux4g-primary-50/60 text-ux4g-primary-700"
              : "border-transparent text-ux4g-neutral-600 hover:text-ux4g-neutral-900",
          )}
        >
          <ShieldAlert className="h-4 w-4" aria-hidden="true" />
          <span>
            Risks &amp; Recommendations ({norm.riskFlags.length + norm.recommendations.length})
          </span>
        </button>
      </div>

      {/* Tab 1: Compliance Matrix */}
      {activeTab === "matrix" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <ListFilter className="h-4 w-4 text-ux4g-neutral-500" aria-hidden="true" />
              <span className="text-xs font-semibold text-ux4g-neutral-700">Filter by status:</span>
              {["ALL", "PASS", "FAIL", "UNKNOWN", "NOT_APPLICABLE"].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={cn(
                    "rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors",
                    statusFilter === status
                      ? "border-ux4g-primary-600 bg-ux4g-primary-600 text-white"
                      : "border-ux4g-neutral-300 bg-white text-ux4g-neutral-700 hover:border-ux4g-primary-400 hover:bg-ux4g-primary-50",
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
            <p className="text-xs text-ux4g-neutral-600">
              Showing {filteredEvaluations.length} of {norm.evaluations.length} evaluated requirements ·{" "}
              <strong>UNKNOWN is never converted to PASS</strong>
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-ux4g-neutral-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-100 text-xs font-bold uppercase text-ux4g-neutral-700">
                  <tr>
                    <th className="w-20 px-4 py-3">ID</th>
                    <th className="w-44 px-4 py-3">Parameter</th>
                    <th className="w-40 px-4 py-3">Tender Spec</th>
                    <th className="w-40 px-4 py-3">Standard Ref</th>
                    <th className="px-4 py-3">Standard Requirement &amp; Evidence</th>
                    <th className="w-32 px-4 py-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ux4g-neutral-200">
                  {filteredEvaluations.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-sm text-ux4g-neutral-600">
                        No technical requirements match the selected filter.
                      </td>
                    </tr>
                  ) : (
                    filteredEvaluations.map((ev, idx) => (
                      <tr
                        key={ev.id || idx}
                        className="odd:bg-white even:bg-ux4g-neutral-50/70 hover:bg-ux4g-primary-50/40"
                      >
                        <td className="px-4 py-3 align-top font-mono text-xs text-ux4g-neutral-600">
                          {ev.id}
                        </td>
                        <td className="px-4 py-3 align-top font-semibold text-ux4g-neutral-900">
                          {ev.parameter}
                        </td>
                        <td className="px-4 py-3 align-top font-mono text-xs text-ux4g-neutral-800">
                          {ev.specifiedValue}
                        </td>
                        <td className="px-4 py-3 align-top font-mono text-xs font-semibold text-ux4g-primary-700">
                          {ev.standard && ev.standard !== "—" ? (
                            <Link
                              href={`/standards/detail?is=${encodeURIComponent(ev.standard)}`}
                              className="hover:underline"
                            >
                              {ev.standard}
                            </Link>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="space-y-1 px-4 py-3 align-top text-xs">
                          <p className="font-medium text-ux4g-neutral-900">{ev.requiredValue}</p>
                          {ev.reason ? <p className="text-ux4g-neutral-700">{ev.reason}</p> : null}
                          {ev.clauseRef ? (
                            <p className="font-mono text-[11px] text-ux4g-neutral-500">
                              Source: {ev.clauseRef}
                            </p>
                          ) : null}
                        </td>
                        <td className="px-4 py-3 text-center align-top">
                          {getStatusBadge(ev.status)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Standards Assessment */}
      {activeTab === "standards" && (
        <div className="grid gap-4 sm:grid-cols-2">
          {norm.standardsAssessed.length === 0 ? (
            <div className="col-span-2 rounded-lg border border-ux4g-neutral-200 bg-white p-8 text-center text-sm text-ux4g-neutral-600">
              No Indian Standards were evaluated in this document.
            </div>
          ) : (
            norm.standardsAssessed.map((std, idx) => (
              <Card key={`${std.designation}-${idx}`} className="border-ux4g-neutral-200 bg-white">
                <CardHeader className="border-b border-ux4g-neutral-200 pb-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <CardTitle className="font-mono text-base font-bold text-ux4g-primary-700">
                        <Link
                          href={`/standards/detail?is=${encodeURIComponent(std.designation)}`}
                          className="hover:underline"
                        >
                          {std.designation}
                        </Link>
                      </CardTitle>
                      {std.qcoEvidenceState && (
                        <Badge
                          variant={
                            std.qcoEvidenceState === "VERIFIED"
                              ? "success"
                              : std.qcoEvidenceState === "SUPERSEDED_OR_CHANGED"
                                ? "warning"
                                : std.qcoEvidenceState === "NOT_APPLICABLE"
                                  ? "outline"
                                  : "muted"
                          }
                          className="text-[11px]"
                        >
                          {std.qcoDisplay || std.qcoEvidenceState}
                        </Badge>
                      )}
                    </div>
                    {getStatusBadge(std.status)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 pt-3 text-xs text-ux4g-neutral-700">
                  {std.title && <p className="font-medium text-ux4g-neutral-900">{std.title}</p>}
                  {std.reason && (
                    <p className="rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-2.5">
                      <span className="font-semibold text-ux4g-neutral-900">Assessment: </span>
                      {std.reason}
                    </p>
                  )}
                  {!std.isCurrent && std.supersededBy && (
                    <p className="font-semibold text-ux4g-orange-900">
                      Superseded edition — replace with {std.supersededBy}
                    </p>
                  )}
                  {typeof std.relevanceScore === "number" && std.relevanceScore > 0 && (
                    <p className="text-[11px] text-ux4g-neutral-600">
                      Relative score: {Math.round(std.relevanceScore * 100)}%
                    </p>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Extracted Clauses */}
      {activeTab === "clauses" && (
        <div className="space-y-3">
          {norm.clauses.length === 0 ? (
            <div className="rounded-lg border border-ux4g-neutral-200 bg-white p-8 text-center text-sm text-ux4g-neutral-600">
              No specific clause blocks were segmented in this document.
            </div>
          ) : (
            norm.clauses.map((clause, idx) => (
              <Card key={clause.clauseId || idx} className="border-ux4g-neutral-200 bg-white">
                <CardContent className="space-y-2 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded border border-ux4g-primary-200 bg-ux4g-primary-50 px-2 py-0.5 font-mono text-xs font-bold text-ux4g-primary-700">
                        {clause.clauseId}
                      </span>
                      <h4 className="text-sm font-semibold text-ux4g-neutral-900">{clause.title}</h4>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-ux4g-neutral-600">
                      <Badge variant="outline">{clause.clauseType}</Badge>
                      {clause.pageNumber !== null && clause.pageNumber > 0 && (
                        <span>Page {clause.pageNumber}</span>
                      )}
                      {clause.isMandatory && <Badge variant="warning">Mandatory</Badge>}
                    </div>
                  </div>
                  <p className="whitespace-pre-line rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3 font-mono text-xs leading-relaxed text-ux4g-neutral-800">
                    {clause.text}
                  </p>
                  {clause.standardsReferenced.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[11px] font-semibold text-ux4g-neutral-600">Cited:</span>
                      {clause.standardsReferenced.map((s) => (
                        <Badge key={s} variant="muted" className="font-mono text-[10px]">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Tab 4: Risks & Recommendations */}
      {activeTab === "risks" && (
        <div className="space-y-6">
          {norm.riskFlags.length > 0 && (
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-ux4g-neutral-900">
                <ShieldAlert className="h-5 w-5 text-ux4g-red-700" aria-hidden="true" />
                Key Compliance &amp; Procurement Risks
              </h3>
              <div className="grid gap-3">
                {norm.riskFlags.map((risk, idx) => (
                  <Alert key={idx} variant="destructive">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    <AlertTitle className="text-xs font-bold uppercase tracking-wide">
                      Risk Flag #{idx + 1}
                    </AlertTitle>
                    <AlertDescription className="mt-1 text-sm">{risk}</AlertDescription>
                  </Alert>
                ))}
              </div>
            </div>
          )}

          {norm.recommendations.length > 0 && (
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-ux4g-neutral-900">
                <Lightbulb className="h-5 w-5 text-ux4g-orange-800" aria-hidden="true" />
                Actionable Recommendations
              </h3>
              <div className="grid gap-2.5">
                {norm.recommendations.map((rec, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-md border border-ux4g-neutral-200 bg-white p-3.5 text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-ux4g-green-700"
                      aria-hidden="true"
                    />
                    <span className="font-medium text-ux4g-neutral-900">{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {norm.riskFlags.length === 0 && norm.recommendations.length === 0 && (
            <div className="rounded-lg border border-ux4g-neutral-200 bg-white p-8 text-center text-sm text-ux4g-neutral-600">
              No specific risk alerts or recommendations were flagged for this document.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
