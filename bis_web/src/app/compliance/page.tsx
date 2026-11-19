"use client";

import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Download,
  ExternalLink,
  HelpCircle,
  Loader2,
  Plus,
  Scale,
  X,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { ScoreGauge } from "@/components/score-gauge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  complianceCheck,
  downloadGapReportPdf,
  gapReportUrl,
  type ComplianceResult,
} from "@/lib/api";
import { formatMs, gradeStyle } from "@/lib/format";
import { appendSessionRecord } from "@/lib/history";

const SECTORS = [
  { value: "", label: "Auto-detect procurement sector" },
  { value: "cables", label: "Cables, Wires & Conductors" },
  { value: "cement", label: "Cement & Construction Materials" },
  { value: "steel", label: "Steel & Metallurgy" },
  { value: "electrical", label: "Electrical Equipment & Switchgear" },
  { value: "water", label: "Pipes, Valves & Water Supply" },
  { value: "medical", label: "Medical Devices & PPE" },
  { value: "food", label: "Food & Agricultural Products" },
];

const SAMPLE_PROFILES = [
  {
    label: "1100 V PVC Insulated Copper Cable",
    sector: "cables",
    product:
      "PVC insulated unsheathed copper conductor cable, rated voltage 1100 V, conductor cross-section 2.5 sq mm, insulation thickness 0.8 mm, conductor resistance 7.41 ohm/km at 20 C",
    standards: ["IS 694:2010"],
  },
  {
    label: "OPC 43 Grade Cement Procurement",
    sector: "cement",
    product:
      "Ordinary Portland Cement 43 Grade, 28-day compressive strength 45 MPa, initial setting time 45 minutes, MgO 3.2%, soundness Le Chatelier expansion 4 mm",
    standards: ["IS 269:2015"],
  },
  {
    label: "Superseded Standard Citation Test",
    sector: "cement",
    product:
      "Portland cement procurement specifying OPC 33 grade with compressive strength 35 MPa and initial setting time 30 minutes",
    standards: ["IS 8112:1989"],
  },
];

function specStatusBadge(status: string) {
  switch (status.toUpperCase()) {
    case "PASS":
      return <Badge variant="success">PASS</Badge>;
    case "FAIL":
      return <Badge variant="destructive">FAIL</Badge>;
    case "NOT_APPLICABLE":
      return <Badge variant="muted">NOT APPLICABLE</Badge>;
    default:
      return <Badge variant="warning">UNKNOWN (Manual Review)</Badge>;
  }
}

function qcoStateBadge(state?: string) {
  switch (state) {
    case "VERIFIED":
      return <Badge variant="success">VERIFIED MANDATORY QCO</Badge>;
    case "NOT_APPLICABLE":
      return <Badge variant="muted">NOT APPLICABLE (Voluntary)</Badge>;
    case "SUPERSEDED_OR_CHANGED":
      return <Badge variant="warning">SUPERSEDED / CHANGED QCO</Badge>;
    case "NOT_FOUND":
      return <Badge variant="outline">NOT FOUND IN QCO INDEX</Badge>;
    case "AMBIGUOUS":
      return <Badge variant="warning">AMBIGUOUS QCO SCOPE</Badge>;
    default:
      return <Badge variant="muted">{state || "UNVERIFIED"}</Badge>;
  }
}

export default function CompliancePage() {
  const [product, setProduct] = React.useState("");
  const [sector, setSector] = React.useState("");
  const [standardInput, setStandardInput] = React.useState("");
  const [standards, setStandards] = React.useState<string[]>([]);

  const [result, setResult] = React.useState<ComplianceResult | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [downloading, setDownloading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function addStandardTag() {
    const tokens = standardInput
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!tokens.length) return;
    setStandards((prev) => Array.from(new Set([...prev, ...tokens])));
    setStandardInput("");
  }

  function removeStandard(code: string) {
    setStandards((prev) => prev.filter((item) => item !== code));
  }

  function applySample(sample: (typeof SAMPLE_PROFILES)[number]) {
    setProduct(sample.product);
    setSector(sample.sector);
    setStandards(sample.standards);
    setStandardInput("");
    setError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const pendingTokens = standardInput
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const mergedStandards = Array.from(new Set([...standards, ...pendingTokens]));
    if (pendingTokens.length) {
      setStandards(mergedStandards);
      setStandardInput("");
    }

    if (!product.trim() && mergedStandards.length === 0) {
      setError("Enter a product specification description or at least one IS standard code.");
      return;
    }

    setBusy(true);
    setError(null);
    try {
      const data = await complianceCheck({
        product_description: product.trim(),
        standards: mergedStandards.length ? mergedStandards : undefined,
        sector: sector || undefined,
      });
      setResult(data);
      appendSessionRecord({
        kind: "compliance",
        title: product.trim().slice(0, 85) || mergedStandards.join(", "),
        subtitle: `${mergedStandards.length || data.standards.length} standard(s) · ${data.specification_checks?.length ?? 0} spec checks`,
        statusLabel: `${data.grade} (${Math.round(data.compliance_score * 100)}%)`,
        compliancePayload: { product: product.trim(), standards: mergedStandards, result: data },
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to run compliance check.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDownloadGapHtml() {
    if (!result) return;
    setDownloading(true);
    try {
      await downloadGapReportPdf(
        result.product_description || product,
        result.standards.map((s) => s.designation || s.input),
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Gap report download failed.");
    } finally {
      setDownloading(false);
    }
  }

  const specChecks = result?.specification_checks ?? [];
  const unknownCount = specChecks.filter((c) => c.status === "UNKNOWN").length;
  const failCount = specChecks.filter((c) => c.status === "FAIL").length;
  const passCount = specChecks.filter((c) => c.status === "PASS").length;
  const style = result ? gradeStyle(result.grade) : null;

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Compliance Evaluation" }]} />

      <PageHeader
        icon={ClipboardCheck}
        tag="Deterministic Evaluation"
        title="Procurement Compliance Evaluator"
        description="Deterministic evaluation of product parameters (SI unit-normalized), Indian Standard currency/supersession status, and Quality Control Order (QCO) audit state."
      />

      {/* Input Evaluation Form */}
      <Card className="border-ux4g-neutral-200 bg-white">
        <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wide text-ux4g-neutral-900 sm:text-sm">
              Procurement Input &amp; Declared Standards
            </CardTitle>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-ux4g-neutral-600">Load sample:</span>
              {SAMPLE_PROFILES.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => applySample(s)}
                  className="rounded-md border border-ux4g-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-ux4g-primary-700 transition-colors hover:border-ux4g-primary-500 hover:bg-ux4g-primary-50"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-1.5 md:col-span-2">
                <Label htmlFor="compliance-product" className="text-xs font-semibold text-ux4g-neutral-800">
                  Product / Technical Specification Description
                </Label>
                <Textarea
                  id="compliance-product"
                  rows={4}
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  placeholder="Describe the material, rated voltage, mechanical strength, dimensions, chemical limits, or tender requirement..."
                  className="text-sm"
                />
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="compliance-sector" className="text-xs font-semibold text-ux4g-neutral-800">
                    Procurement Sector
                  </Label>
                  <select
                    id="compliance-sector"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="h-9 w-full rounded-md border border-ux4g-neutral-300 bg-white px-3 text-sm text-ux4g-neutral-900 focus:border-ux4g-primary-600 focus:outline-none focus:ring-2 focus:ring-ux4g-primary-600/20"
                  >
                    {SECTORS.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="compliance-std" className="text-xs font-semibold text-ux4g-neutral-800">
                    Declared Indian Standards (optional)
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="compliance-std"
                      value={standardInput}
                      onChange={(e) => setStandardInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addStandardTag();
                        }
                      }}
                      placeholder="e.g., IS 694:2010, IS 269"
                      className="h-9 text-sm"
                    />
                    <Button type="button" variant="outline" size="sm" onClick={addStandardTag}>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add
                    </Button>
                  </div>
                  {standards.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {standards.map((code) => (
                        <Badge key={code} variant="outline" className="gap-1 bg-ux4g-neutral-50 pr-1">
                          <span className="font-mono">{code}</span>
                          <button
                            type="button"
                            onClick={() => removeStandard(code)}
                            aria-label={`Remove ${code}`}
                            className="rounded p-0.5 hover:bg-ux4g-neutral-200"
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ux4g-neutral-200 pt-3">
              <p className="text-xs text-ux4g-neutral-600">
                Calculations run deterministically via Python rules;{" "}
                <span className="font-semibold text-ux4g-orange-900">UNKNOWN</span> parameters trigger
                explicit warnings instead of hidden passes.
              </p>
              <Button type="submit" disabled={busy}>
                {busy ? (
                  <>
                    <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />
                    Evaluating Compliance…
                  </>
                ) : (
                  <>
                    <ClipboardCheck className="mr-1.5 h-4 w-4" aria-hidden="true" />
                    Run Deterministic Compliance Check
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {error ? (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Compliance evaluation error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      {result ? (
        <div className="space-y-5">
          {/* Score Overview + Capping Alert */}
          <Card className="border-ux4g-neutral-200 bg-white">
            <CardContent className="grid gap-6 p-5 md:grid-cols-3 md:items-center">
              <div className="flex flex-col items-center border-b border-ux4g-neutral-200 pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-4">
                <ScoreGauge
                  score={result.compliance_score}
                  color={style?.ring || "#4A2BC2"}
                  label={result.grade}
                  sublabel={`Deterministic Score (${formatMs(result.took_ms)})`}
                />
              </div>

              <div className="space-y-3 md:col-span-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className={style?.badge || "bg-ux4g-primary-600 text-white"}>
                    {result.grade}
                  </Badge>
                  <Badge variant="outline">Status: {result.compliance_status}</Badge>
                  {result.sector ? <Badge variant="muted">Sector: {result.sector}</Badge> : null}
                  {result.weights_redistributed ? (
                    <Badge variant="muted">Weights redistributed</Badge>
                  ) : null}
                </div>

                <div className="grid gap-2 text-xs sm:grid-cols-4">
                  <div className="rounded-md border border-ux4g-green-300 bg-ux4g-green-50 px-3 py-2 text-ux4g-green-800">
                    <span className="font-bold">PASS:</span> {passCount}
                  </div>
                  <div className="rounded-md border border-ux4g-red-300 bg-ux4g-red-50 px-3 py-2 text-ux4g-red-900">
                    <span className="font-bold">FAIL:</span> {failCount}
                  </div>
                  <div className="rounded-md border border-ux4g-orange-300 bg-ux4g-orange-50 px-3 py-2 text-ux4g-orange-900">
                    <span className="font-bold">UNKNOWN:</span> {unknownCount}
                  </div>
                  <div className="rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 px-3 py-2 text-ux4g-neutral-800">
                    <span className="font-bold">QCO Missing:</span>{" "}
                    {result.mandatory_missing.length}
                  </div>
                </div>

                {result.grade_capped_by ? (
                  <Alert variant="warning">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Compliance Grade Capped Deterministically</AlertTitle>
                    <AlertDescription>{result.grade_capped_by}</AlertDescription>
                  </Alert>
                ) : null}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void handleDownloadGapHtml()}
                    disabled={downloading}
                    className="gap-1.5 text-xs"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    {downloading ? "Exporting…" : "Download HTML Gap Report"}
                  </Button>
                  <a
                    href={gapReportUrl(
                      result.product_description || product,
                      result.standards.map((s) => s.designation || s.input),
                    )}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 rounded-md border border-ux4g-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-ux4g-primary-700 hover:border-ux4g-primary-600 hover:bg-ux4g-primary-50"
                  >
                    Open Printable Gap Report
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <Link
                    href="/reports"
                    className="inline-flex items-center gap-1 px-2 text-xs font-semibold text-ux4g-primary-700 hover:underline"
                  >
                    Saved in Session Register
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="specs">
            <TabsList>
              <TabsTrigger value="specs">
                Specification Checks ({specChecks.length})
              </TabsTrigger>
              <TabsTrigger value="qco">
                QCO &amp; Standard Status ({result.standards.length})
              </TabsTrigger>
              <TabsTrigger value="advisories">
                Action Items &amp; Conflicts ({result.action_items.length + result.conflicts.length})
              </TabsTrigger>
            </TabsList>

            {/* Tab 1: Specification Checks (Strict UNKNOWN != PASS) */}
            <TabsContent value="specs">
              <Card className="border-ux4g-neutral-200 bg-white">
                <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
                  <CardTitle className="flex items-center gap-2 text-sm font-bold text-ux4g-neutral-900">
                    <CheckCircle2 className="h-4 w-4 text-ux4g-primary-600" aria-hidden="true" />
                    Technical Specification Verification Table
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  {specChecks.length === 0 ? (
                    <div className="p-6 text-sm text-ux4g-neutral-600">
                      No numeric or categorical parameters were matched against indexed clauses for
                      the provided description. Add measurable values (e.g., voltage rating,
                      compressive strength, thickness, diameter) to enable clause checking.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-100 font-semibold text-ux4g-neutral-700">
                            <th className="px-3 py-2.5">Parameter</th>
                            <th className="px-3 py-2.5">Product Value</th>
                            <th className="px-3 py-2.5">Standard Requirement</th>
                            <th className="px-3 py-2.5">Standard / Clause</th>
                            <th className="px-3 py-2.5">Result</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-ux4g-neutral-200">
                          {specChecks.map((row, idx) => (
                            <tr
                              key={`${row.parameter}-${idx}`}
                              className={
                                row.status === "FAIL"
                                  ? "bg-ux4g-red-50/60"
                                  : row.status === "UNKNOWN"
                                    ? "bg-ux4g-orange-50/50"
                                    : "hover:bg-ux4g-primary-50/40"
                              }
                            >
                              <td className="px-3 py-2.5 font-semibold text-ux4g-neutral-900">
                                {row.parameter}
                              </td>
                              <td className="px-3 py-2.5 font-mono text-ux4g-neutral-800">
                                {row.product_value || "—"}
                              </td>
                              <td className="px-3 py-2.5 font-mono text-ux4g-neutral-800">
                                {row.operator ? `${row.operator} ` : ""}
                                {row.required_value || "Not deterministically confirmed"}
                                {row.unit ? ` ${row.unit}` : ""}
                              </td>
                              <td className="px-3 py-2.5 text-ux4g-neutral-700">
                                <span className="font-mono font-semibold text-ux4g-primary-700">
                                  {row.standard || "—"}
                                </span>
                                {row.clause ? ` (Cl. ${row.clause})` : ""}
                                {row.explanation ? (
                                  <p className="mt-0.5 text-[11px] text-ux4g-neutral-600">
                                    {row.explanation}
                                  </p>
                                ) : null}
                              </td>
                              <td className="px-3 py-2.5 whitespace-nowrap">
                                {specStatusBadge(row.status)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 2: Separated Regulatory & QCO Verification */}
            <TabsContent value="qco" className="space-y-4">
              <Alert variant="info">
                <Scale className="h-4 w-4" />
                <AlertTitle>Regulatory QCO Verification Source: {result.qco_source}</AlertTitle>
                <AlertDescription>
                  Quality Control Order applicability is tracked separately from technical clause
                  checks using curated audit evidence states ({result.qco_size} indexed entries).
                  Always verify latest notifications on official DPIIT / Gazette of India portals.
                </AlertDescription>
              </Alert>

              {result.mandatory_missing.length > 0 ? (
                <Alert variant="destructive">
                  <XCircle className="h-4 w-4" />
                  <AlertTitle>Mandatory Verified QCO Standards Missing</AlertTitle>
                  <AlertDescription className="font-mono">
                    {result.mandatory_missing.join(", ")}
                  </AlertDescription>
                </Alert>
              ) : null}

              <div className="overflow-x-auto rounded-lg border border-ux4g-neutral-200 bg-white">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-100 font-semibold text-ux4g-neutral-700">
                      <th className="px-3 py-2.5">Standard Designation</th>
                      <th className="px-3 py-2.5">Currency</th>
                      <th className="px-3 py-2.5">QCO Evidence State</th>
                      <th className="px-3 py-2.5">Notification / Ministry / Applicability</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ux4g-neutral-200">
                    {result.standards.map((row, idx) => (
                      <tr key={`${row.canonical}-${idx}`} className="hover:bg-ux4g-primary-50/40">
                        <td className="px-3 py-2.5 align-top">
                          <Link
                            href={`/standards/detail?is=${encodeURIComponent(row.designation || row.input)}`}
                            className="font-mono font-bold text-ux4g-primary-700 hover:underline"
                          >
                            {row.designation || row.input}
                          </Link>
                          <p className="mt-0.5 text-ux4g-neutral-700">
                            {row.title || "Title not indexed"}
                          </p>
                        </td>
                        <td className="px-3 py-2.5 align-top">
                          {row.is_current ? (
                            <Badge variant="success">Current</Badge>
                          ) : (
                            <Badge variant="warning">Superseded</Badge>
                          )}
                        </td>
                        <td className="px-3 py-2.5 align-top">
                          {qcoStateBadge(row.qco_evidence_state)}
                        </td>
                        <td className="px-3 py-2.5 align-top text-ux4g-neutral-700">
                          {row.qco_title ? (
                            <p className="font-semibold text-ux4g-neutral-900">{row.qco_title}</p>
                          ) : null}
                          {row.qco_notification || row.qco_ministry ? (
                            <p>
                              {[row.qco_notification, row.qco_ministry, row.qco_effective_date]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          ) : null}
                          {row.applicability_reason ? (
                            <p className="mt-0.5 text-ux4g-neutral-600">
                              {row.applicability_reason}
                            </p>
                          ) : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            {/* Tab 3: Supersession, Conflicts, Action Items, Limitations */}
            <TabsContent value="advisories" className="space-y-4">
              {result.superseded_used.length > 0 ? (
                <Alert variant="warning">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Superseded Standards Cited</AlertTitle>
                  <AlertDescription className="space-y-1">
                    {result.superseded_used.map((sup, idx) => (
                      <p key={idx}>
                        <span className="font-mono font-bold">{sup.used}</span> → Replace with{" "}
                        <span className="font-mono font-bold">{sup.replace_with}</span>
                      </p>
                    ))}
                  </AlertDescription>
                </Alert>
              ) : null}

              {result.conflicts.length > 0 ? (
                <Card className="border-ux4g-orange-300 bg-ux4g-orange-50">
                  <CardHeader className="py-3">
                    <CardTitle className="text-sm font-bold text-ux4g-orange-900">
                      Detected Specification Conflicts ({result.conflicts.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1.5 text-xs text-ux4g-orange-900">
                    {result.conflicts.map((c, idx) => (
                      <p key={idx}>
                        • {c.standards ? `[${c.standards}] ` : ""}
                        {c.detail || c.type}
                      </p>
                    ))}
                  </CardContent>
                </Card>
              ) : null}

              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-ux4g-neutral-200 bg-white">
                  <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
                    <CardTitle className="text-sm font-bold text-ux4g-neutral-900">
                      Recommended Action Items
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3 text-xs text-ux4g-neutral-700">
                    {result.action_items.length ? (
                      <ul className="list-disc space-y-1.5 pl-4">
                        {result.action_items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-ux4g-neutral-600">No corrective actions flagged.</p>
                    )}
                  </CardContent>
                </Card>

                <Card className="border-ux4g-neutral-200 bg-white">
                  <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
                    <CardTitle className="flex items-center gap-1.5 text-sm font-bold text-ux4g-neutral-900">
                      <HelpCircle className="h-4 w-4 text-ux4g-primary-600" aria-hidden="true" />
                      Audit Scope &amp; Limitations
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3 text-xs text-ux4g-neutral-700">
                    <ul className="list-disc space-y-1.5 pl-4">
                      {result.limitations.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                      <li>
                        Academic prototype; confirm binding QCO and clause text against official BIS
                        publications before tender issue.
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      ) : null}
    </div>
  );
}
