"use client";

import {
  AlertTriangle,
  FileSearch,
  FileText,
  Loader2,
  Upload,
} from "lucide-react";
import * as React from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { TenderMatrixView } from "@/components/tender-matrix-view";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { UploadDropzone } from "@/components/upload-dropzone";
import {
  analyzeTenderFile,
  analyzeTenderText,
  normalizeTenderAnalysis,
  type TenderAnalysisResponse,
} from "@/lib/api";
import { appendSessionRecord } from "@/lib/history";

const SECTORS = [
  { value: "", label: "Auto-detect sector" },
  { value: "cables", label: "Cables & Conductors" },
  { value: "cement", label: "Cement & Construction" },
  { value: "steel", label: "Steel & Metallurgy" },
  { value: "electrical", label: "Electrical & Switchgear" },
  { value: "water", label: "Pipes & Water Supply" },
  { value: "medical", label: "Medical Devices" },
];

const SAMPLE_TENDER_TEXT = `TENDER SPECIFICATION: SUPPLY OF PVC INSULATED COPPER POWER CABLES
Clause 1. Scope & Standards:
All PVC insulated unsheathed copper cables shall conform to IS 694:2010 and shall bear valid ISI certification under QCO norms.
Clause 2. Conductor & Voltage Grade:
Conductor cross-section shall be 2.5 sq mm annealed copper, rated voltage 1100 V AC, conductor resistance not exceeding 7.41 ohm/km at 20 C.
Clause 3. Insulation Thickness:
Nominal PVC insulation thickness shall be 0.8 mm and shall withstand high voltage spark test per IS 694.`;

export default function UploadPage() {
  const [file, setFile] = React.useState<File | null>(null);
  const [productType, setProductType] = React.useState("");
  const [sector, setSector] = React.useState("");

  const [tenderTitle, setTenderTitle] = React.useState("");
  const [tenderText, setTenderText] = React.useState("");

  const [analysis, setAnalysis] = React.useState<TenderAnalysisResponse | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function saveRun(res: TenderAnalysisResponse) {
    const norm = normalizeTenderAnalysis(res);
    appendSessionRecord({
      kind: "tender",
      title: norm.title,
      subtitle: `${norm.clauses.length} clauses · ${norm.evaluations.length} parameter checks`,
      statusLabel: `${norm.overallGrade} (${Math.round(norm.complianceScore * 100)}%)`,
      tenderPayload: res,
    });
  }

  async function handleFileSelect(chosen: File) {
    setFile(chosen);
    setBusy(true);
    setError(null);
    setAnalysis(null);
    try {
      const res = await analyzeTenderFile(chosen, {
        product_type: productType.trim() || undefined,
        sector: sector || undefined,
      });
      setAnalysis(res);
      saveRun(res);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to analyse uploaded tender file.");
    } finally {
      setBusy(false);
    }
  }

  async function handleTextSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!tenderText.trim()) {
      setError("Paste tender specification clauses before starting analysis.");
      return;
    }
    setBusy(true);
    setError(null);
    setAnalysis(null);
    try {
      const res = await analyzeTenderText({
        tender_text: tenderText.trim(),
        title: tenderTitle.trim() || "Pasted Tender Specification",
        product_type: productType.trim() || undefined,
        sector: sector || undefined,
      });
      setAnalysis(res);
      saveRun(res);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to analyse tender text.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Tender Compliance Analysis" }]} />

      <PageHeader
        icon={FileSearch}
        tag="PDF / DOCX / TXT"
        title="Tender Document & Specification Analyzer"
        description="Extract procurement clauses, identify referenced and missing BIS standards, validate QCO status, and export a formatted DOCX or PDF compliance matrix."
      />

      <Card className="border-ux4g-neutral-200 bg-white">
        <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
          <CardTitle className="text-xs font-bold uppercase tracking-wide text-ux4g-neutral-900 sm:text-sm">
            Optional Context Overrides
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 pt-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="tender-product-type" className="text-xs font-semibold text-ux4g-neutral-800">
              Procurement Item / Product Type (optional)
            </Label>
            <Input
              id="tender-product-type"
              value={productType}
              onChange={(e) => setProductType(e.target.value)}
              placeholder="e.g., 11 kV XLPE Armoured Power Cable"
              className="h-9 text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tender-sector" className="text-xs font-semibold text-ux4g-neutral-800">
              Procurement Sector (optional)
            </Label>
            <select
              id="tender-sector"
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
        </CardContent>
      </Card>

      <Tabs defaultValue="file">
        <TabsList>
          <TabsTrigger value="file" className="gap-1.5">
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Upload Tender Document (PDF / DOCX / TXT)
          </TabsTrigger>
          <TabsTrigger value="text" className="gap-1.5">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Paste Tender Clause Text
          </TabsTrigger>
        </TabsList>

        <TabsContent value="file">
          <Card className="border-ux4g-neutral-200 bg-white">
            <CardContent className="pt-5">
              <UploadDropzone
                file={file}
                busy={busy}
                onFile={(chosen) => void handleFileSelect(chosen)}
                onClear={() => {
                  setFile(null);
                  setAnalysis(null);
                  setError(null);
                }}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="text">
          <Card className="border-ux4g-neutral-200 bg-white">
            <CardContent className="pt-5">
              <form onSubmit={handleTextSubmit} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Label htmlFor="tender-title" className="text-xs font-semibold text-ux4g-neutral-800">
                    Tender Reference / Document Title
                  </Label>
                  <button
                    type="button"
                    onClick={() => {
                      setTenderTitle("Supply of 1100 V PVC Copper Cable");
                      setTenderText(SAMPLE_TENDER_TEXT);
                      setProductType("PVC insulated copper cable 1100 V");
                      setSector("cables");
                    }}
                    className="rounded-md border border-ux4g-neutral-300 bg-ux4g-neutral-50 px-2.5 py-1 text-xs font-medium text-ux4g-primary-700 hover:border-ux4g-primary-500 hover:bg-ux4g-primary-50"
                  >
                    Load illustrative tender excerpt
                  </button>
                </div>

                <Input
                  id="tender-title"
                  value={tenderTitle}
                  onChange={(e) => setTenderTitle(e.target.value)}
                  placeholder="e.g., NIT-2026-ELEC-04 Supply of PVC Power Cables"
                  className="h-9 text-sm"
                />

                <div className="space-y-1.5">
                  <Label htmlFor="tender-body" className="text-xs font-semibold text-ux4g-neutral-800">
                    Tender Technical Clauses
                  </Label>
                  <Textarea
                    id="tender-body"
                    rows={8}
                    value={tenderText}
                    onChange={(e) => setTenderText(e.target.value)}
                    placeholder="Paste technical specification clauses containing IS standards, testing conditions, ratings, or material tolerances..."
                    className="font-mono text-xs sm:text-sm"
                  />
                </div>

                <div className="flex justify-end">
                  <Button type="submit" disabled={busy}>
                    {busy ? (
                      <>
                        <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />
                        Analysing Tender Clauses…
                      </>
                    ) : (
                      <>
                        <FileSearch className="mr-1.5 h-4 w-4" aria-hidden="true" />
                        Generate Compliance Matrix
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {error ? (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Tender analysis failed</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      {analysis ? <TenderMatrixView analysis={analysis} /> : null}
    </div>
  );
}
