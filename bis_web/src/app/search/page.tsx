"use client";

import {
  AlertTriangle,
  CheckCircle2,
  FileSearch,
  FileText,
  FileUp,
  Filter,
  Loader2,
  Search,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";

import { AnswerPanel } from "@/components/answer-panel";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { SearchBar } from "@/components/search-bar";
import { StandardCard } from "@/components/standard-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  listStandards,
  recommend,
  recommendPdf,
  search,
  sendFeedback,
  type PdfRecommendResponse,
  type RecommendResponse,
  type SearchResponse,
} from "@/lib/api";
import { cleanDivisionName, cleanSupersededBy, formatMs } from "@/lib/format";
import { appendSessionRecord } from "@/lib/history";

function SearchWorkspace() {
  const router = useRouter();
  const params = useSearchParams();
  const initialQuery = params.get("q") ?? "";

  const [query, setQuery] = React.useState(initialQuery);
  const [division, setDivision] = React.useState("");
  const [divisions, setDivisions] = React.useState<string[]>([]);
  const [includeSuperseded, setIncludeSuperseded] = React.useState(true);
  const [includePassages, setIncludePassages] = React.useState(true);
  const [reranker, setReranker] = React.useState<"auto" | "off">("auto");

  const [recData, setRecData] = React.useState<RecommendResponse | PdfRecommendResponse | null>(null);
  const [searchData, setSearchData] = React.useState<SearchResponse | null>(null);
  const [pdfFile, setPdfFile] = React.useState<File | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [feedbackSent, setFeedbackSent] = React.useState<"yes" | "no" | null>(null);
  const pdfInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    listStandards({ limit: 1 })
      .then((res) => {
        setDivisions(res.facets?.divisions ?? []);
      })
      .catch(() => {
        // Non-fatal: facet list only improves filtering
      });
  }, []);

  const executeQuery = React.useCallback(
    async (targetQuery: string, opts?: { domain?: string; sup?: boolean; pass?: boolean; rr?: "auto" | "off" }) => {
      const cleaned = targetQuery.trim();
      if (!cleaned) return;
      setBusy(true);
      setError(null);
      setFeedbackSent(null);
      setPdfFile(null);

      const useDomain = opts?.domain ?? division;
      const useSup = opts?.sup ?? includeSuperseded;
      const usePass = opts?.pass ?? includePassages;
      const useRr = opts?.rr ?? reranker;

      try {
        const [searchRes, recRes] = await Promise.all([
          search({
            q: cleaned,
            limit: 12,
            domain: useDomain || undefined,
            include_superseded: useSup,
            include_passages: usePass,
            reranker: useRr,
          }),
          recommend({
            query: cleaned,
            top_k: 8,
            include_passages: true,
          }),
        ]);
        setSearchData(searchRes);
        setRecData(recRes);

        appendSessionRecord({
          kind: "recommendation",
          title: cleaned.slice(0, 90),
          subtitle: `${searchRes.results.length} matched hits · Mode: ${recRes.mode}`,
          statusLabel: recRes.grounded ? "Grounded" : "Unverified Citation Warning",
          recommendationPayload: recRes,
        });
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to query the BIS search engine.");
      } finally {
        setBusy(false);
      }
    },
    [division, includeSuperseded, includePassages, reranker],
  );

  React.useEffect(() => {
    const urlQ = params.get("q") ?? "";
    setQuery(urlQ);
    if (urlQ.trim()) {
      void executeQuery(urlQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  function handleSubmit(nextQuery: string) {
    setQuery(nextQuery);
    router.push(`/search?q=${encodeURIComponent(nextQuery)}`);
  }

  async function handlePdfUpload(file: File) {
    setError(null);
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
      setError(`${file.name} is not a PDF document. Upload a .pdf product specification sheet or use Tender/RFP Analyzer for DOCX/TXT files.`);
      return;
    }
    if (file.size === 0) {
      setError(`${file.name} is empty (0 bytes). Select a readable PDF specification.`);
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError(`${file.name} exceeds the 10.0 MB upload limit.`);
      return;
    }

    setBusy(true);
    setPdfFile(file);
    setSearchData(null);
    setRecData(null);
    setFeedbackSent(null);
    try {
      const res = await recommendPdf(file, { top_k: 6, include_passages: false });
      setRecData(res);
      appendSessionRecord({
        kind: "recommendation",
        title: `PDF: ${file.name}`.slice(0, 90),
        subtitle: `${res.source_document?.pages ?? 1} page(s) · Mode: ${res.mode}`,
        statusLabel: res.grounded ? "Grounded" : "Unverified Citation Warning",
        recommendationPayload: res,
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to extract text and recommend standards from PDF.");
    } finally {
      setBusy(false);
    }
  }

  function handleClearPdf() {
    setPdfFile(null);
    if (!query.trim()) {
      setRecData(null);
    }
    if (pdfInputRef.current) {
      pdfInputRef.current.value = "";
    }
  }

  async function handleFeedback(helpful: boolean) {
    const feedbackQuery = query.trim() || (pdfFile ? `[PDF] ${pdfFile.name}` : "");
    if (!feedbackQuery) return;
    try {
      await sendFeedback({ query: feedbackQuery, helpful });
      setFeedbackSent(helpful ? "yes" : "no");
    } catch {
      // Ignore transient telemetry error
    }
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Standards Search & Recommendation" }]} />

      <PageHeader
        icon={Search}
        tag="Hybrid Retrieval + RAG"
        title="Standards Search & AI Recommendation"
        description="Run hybrid keyword, TF-IDF, and dense vector search paired with citation-verified RAG advisory and product PDF analysis."
      >
        <Link
          href="/compliance"
          className="inline-flex items-center gap-1.5 rounded-md border border-ux4g-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-ux4g-neutral-900 transition-colors hover:border-ux4g-primary-600 hover:bg-ux4g-primary-50 hover:text-ux4g-primary-700"
        >
          Evaluate Compliance
        </Link>
      </PageHeader>

      <Card className="border-ux4g-neutral-200 bg-white">
        <CardContent className="space-y-4 pt-5">
          <SearchBar
            size="inline"
            initialValue={query}
            onSubmit={handleSubmit}
            showExamples={!query}
            busy={busy}
          />

          <div className="flex flex-wrap items-center gap-3 border-t border-ux4g-neutral-200 pt-3 text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-ux4g-neutral-800">
              <Filter className="h-3.5 w-3.5 text-ux4g-primary-600" aria-hidden="true" />
              Search Filters:
            </span>

            <label className="flex items-center gap-1.5 text-ux4g-neutral-700">
              <span>Division:</span>
              <select
                aria-label="Filter by BIS technical division"
                value={division}
                onChange={(e) => {
                  const val = e.target.value;
                  setDivision(val);
                  if (query.trim()) void executeQuery(query, { domain: val });
                }}
                className="h-8 max-w-[230px] rounded-md border border-ux4g-neutral-300 bg-white px-2 text-xs text-ux4g-neutral-900 focus:border-ux4g-primary-600 focus:outline-none focus:ring-2 focus:ring-ux4g-primary-600/20"
              >
                <option value="">All divisions</option>
                {divisions.map((raw) => (
                  <option key={raw} value={raw}>
                    {cleanDivisionName(raw) || raw}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex cursor-pointer items-center gap-1.5 text-ux4g-neutral-700">
              <input
                type="checkbox"
                checked={includeSuperseded}
                onChange={(e) => {
                  const next = e.target.checked;
                  setIncludeSuperseded(next);
                  if (query.trim()) void executeQuery(query, { sup: next });
                }}
                className="h-3.5 w-3.5 accent-ux4g-primary-600"
              />
              <span>Include superseded standards</span>
            </label>

            <label className="flex cursor-pointer items-center gap-1.5 text-ux4g-neutral-700">
              <input
                type="checkbox"
                checked={includePassages}
                onChange={(e) => {
                  const next = e.target.checked;
                  setIncludePassages(next);
                  if (query.trim()) void executeQuery(query, { pass: next });
                }}
                className="h-3.5 w-3.5 accent-ux4g-primary-600"
              />
              <span>Include text passages</span>
            </label>

            <label className="flex items-center gap-1.5 text-ux4g-neutral-700">
              <span>Reranker:</span>
              <select
                aria-label="Select cross-encoder reranker mode"
                value={reranker}
                onChange={(e) => {
                  const next = e.target.value === "off" ? "off" : "auto";
                  setReranker(next);
                  if (query.trim()) void executeQuery(query, { rr: next });
                }}
                className="h-8 rounded-md border border-ux4g-neutral-300 bg-white px-2 text-xs text-ux4g-neutral-900 focus:border-ux4g-primary-600 focus:outline-none focus:ring-2 focus:ring-ux4g-primary-600/20"
              >
                <option value="auto">Auto (recommended)</option>
                <option value="off">Off (pure RRF)</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ux4g-neutral-200 pt-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-ux4g-neutral-700">
              <FileUp className="h-4 w-4 text-ux4g-primary-600" aria-hidden="true" />
              <span className="font-semibold text-ux4g-neutral-900">
                Or upload a Product Specification PDF:
              </span>
              <span className="text-ux4g-neutral-600">
                Extracts text &amp; IS codes directly from your product specification PDF
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={pdfInputRef}
                type="file"
                accept=".pdf,application/pdf"
                aria-label="Upload product specification PDF for standard recommendations"
                className="hidden"
                onChange={(e) => {
                  const picked = e.target.files?.[0];
                  if (picked) void handlePdfUpload(picked);
                }}
              />
              {pdfFile ? (
                <div className="inline-flex items-center gap-2 rounded-md border border-ux4g-neutral-300 bg-ux4g-neutral-50 px-2.5 py-1 text-xs">
                  <FileText className="h-3.5 w-3.5 text-ux4g-primary-600" aria-hidden="true" />
                  <span className="max-w-[180px] truncate font-medium text-ux4g-neutral-900">
                    {pdfFile.name}
                  </span>
                  <button
                    type="button"
                    onClick={handleClearPdf}
                    aria-label="Clear uploaded product PDF"
                    className="rounded p-0.5 text-ux4g-neutral-500 hover:bg-ux4g-neutral-200 hover:text-ux4g-neutral-900"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={busy}
                onClick={() => pdfInputRef.current?.click()}
                className="h-8 gap-1.5 text-xs font-semibold"
              >
                <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                {pdfFile ? "Replace Product PDF" : "Upload Product PDF"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {error ? (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Search request failed</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      {busy ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-ux4g-primary-700">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            {pdfFile
              ? "Extracting PDF text and generating grounded recommendation…"
              : "Querying hybrid index and generating grounded recommendation…"}
          </div>
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      ) : !query.trim() && !recData ? (
        <EmptyState
          icon={FileSearch}
          title="Enter a procurement requirement, IS code, or upload a Product PDF"
          hint="You can search by product specification (e.g., 11 kV XLPE underground cable), Indian Standard number (e.g., IS 456:2000), or upload a searchable PDF specification sheet above."
        />
      ) : (
        <div className="min-w-0 max-w-full space-y-5">
          {recData?.source_document ? (
            <Card className="border-ux4g-neutral-200 bg-ux4g-neutral-50">
              <CardContent className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
                <div className="space-y-1">
                  <p className="font-semibold text-ux4g-neutral-900">
                    Product Specification PDF Analyzed:{" "}
                    {pdfFile?.name || recData.source_document.filename || "Uploaded PDF"}
                  </p>
                  <p className="text-ux4g-neutral-600">
                    Extractor:{" "}
                    <span className="font-mono text-ux4g-neutral-800">
                      {recData.source_document.extractor}
                    </span>{" "}
                    · {recData.source_document.pages} page(s) ·{" "}
                    {recData.source_document.chars.toLocaleString()} characters
                  </p>
                </div>
                {recData.detected_designations?.length ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-ux4g-neutral-700">Detected IS Codes:</span>
                    {recData.detected_designations.map((desig) => (
                      <Link
                        key={desig}
                        href={`/standards/detail?is=${encodeURIComponent(desig)}`}
                        className="rounded border border-ux4g-primary-200 bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-ux4g-primary-700 hover:bg-ux4g-primary-50"
                      >
                        {desig}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </CardContent>
            </Card>
          ) : null}

          {searchData?.supersession_warnings?.length ? (
            <Alert variant="warning">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Supersession Notice Detected in Query</AlertTitle>
              <AlertDescription className="space-y-1">
                {searchData.supersession_warnings.map((w, i) => {
                  const text =
                    typeof w === "string"
                      ? w
                      : w.message ||
                        [
                          w.designation,
                          w.superseded_by
                            ? `superseded by ${cleanSupersededBy(w.superseded_by) || "newer revision"}`
                            : "is superseded",
                        ]
                          .filter(Boolean)
                          .join(" — ");
                  return <p key={i}>{text}</p>;
                })}
              </AlertDescription>
            </Alert>
          ) : null}

          <Tabs defaultValue="summary">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <TabsList>
                <TabsTrigger value="summary">AI Recommendation &amp; Citations</TabsTrigger>
                <TabsTrigger value="results">
                  Matched Standards &amp; Passages ({searchData?.results.length ?? 0})
                </TabsTrigger>
              </TabsList>

              {searchData ? (
                <div className="flex flex-wrap items-center gap-2 text-xs text-ux4g-neutral-600">
                  <Badge variant="outline">Intent: {searchData.intent}</Badge>
                  <Badge variant="muted">Reranker: {searchData.reranker}</Badge>
                  <span>Search {formatMs(searchData.took_ms)}</span>
                </div>
              ) : null}
            </div>

            <TabsContent value="summary" className="space-y-4">
              {recData ? <AnswerPanel answer={recData} /> : null}

              {recData ? (
                <Card className="border-ux4g-neutral-200 bg-white">
                  <CardContent className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
                    <span className="font-medium text-ux4g-neutral-700">
                      Were the retrieved BIS citations relevant to this procurement query?
                    </span>
                    <div className="flex items-center gap-2">
                      {feedbackSent ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-ux4g-green-700">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Feedback recorded ({feedbackSent === "yes" ? "Helpful" : "Needs review"})
                        </span>
                      ) : (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => void handleFeedback(true)}
                            className="h-7 gap-1 px-2.5 text-xs"
                          >
                            <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                            Helpful
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => void handleFeedback(false)}
                            className="h-7 gap-1 px-2.5 text-xs"
                          >
                            <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
                            Not Helpful
                          </Button>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ) : null}
            </TabsContent>

            <TabsContent value="results" className="space-y-3">
              {searchData?.results.length ? (
                searchData.results.map((hit, index) => (
                  <StandardCard
                    key={`${hit.id}-${index}`}
                    result={hit}
                    results={searchData.results}
                    rank={index + 1}
                  />
                ))
              ) : recData?.source_document ? (
                <EmptyState
                  icon={FileText}
                  title="Direct PDF recommendation active"
                  hint={
                    recData.detected_designations?.length
                      ? "Click any detected IS code above to inspect full clauses, or run a text search query to browse individual chunk hits."
                      : "Enter keywords in the search box above if you also want to browse passage-level chunk hits."
                  }
                />
              ) : (
                <EmptyState
                  icon={Search}
                  title="No matching standards or passages found"
                  hint="Try removing division restrictions, enabling superseded standards, or broadening the technical keywords."
                />
              )}
            </TabsContent>
          </Tabs>

          {searchData?.notes?.length ? (
            <Card className="border-ux4g-neutral-200 bg-ux4g-neutral-50">
              <CardHeader className="py-2.5">
                <CardTitle className="text-xs font-bold uppercase tracking-wide text-ux4g-neutral-700">
                  Retrieval Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 pb-3 text-xs text-ux4g-neutral-600">
                {searchData.notes.map((n, i) => (
                  <p key={i}>• {n}</p>
                ))}
              </CardContent>
            </Card>
          ) : null}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <React.Suspense
      fallback={
        <div className="space-y-4">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-24 w-full" />
        </div>
      }
    >
      <SearchWorkspace />
    </React.Suspense>
  );
}
