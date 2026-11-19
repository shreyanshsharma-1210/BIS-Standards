"use client";

import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Loader2,
  RotateCcw,
  Send,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  downloadReportDocx,
  downloadReportPdf,
  recommend,
  sendFeedback,
  type Citation,
  type RecommendResponse,
  type SearchResult,
  type StructuredReport,
} from "@/lib/api";
import { formatMs, truncate } from "@/lib/format";
import { appendSessionRecord } from "@/lib/history";

export interface ChatEntry {
  id: string;
  question: string;
  answer: string;
  citations: Citation[];
  unsupported_citations: string[];
  warnings: string[];
  notes: string[];
  grounded: boolean;
  mode: string;
  generator: string;
  intent: string;
  report?: StructuredReport | null;
  passages?: SearchResult[] | null;
  took_ms?: number;
  timestamp: string;
  error?: string;
  feedbackGiven?: "up" | "down";
}

const SUGGESTIONS = [
  "What Indian Standards apply to drinking water quality limits?",
  "Which BIS standards govern outdoor LED street lighting luminaires?",
  "Is IS 456:1978 current or superseded, and what replaces it?",
  "Recommend standards for household electrical appliance safety and PVC cables.",
];

export function ChatPanel() {
  const [entries, setEntries] = React.useState<ChatEntry[]>([]);
  const [input, setInput] = React.useState("");
  const [topK, setTopK] = React.useState("6");
  const [includePassages, setIncludePassages] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [exportingKey, setExportingKey] = React.useState<string | null>(null);
  const [exportError, setExportError] = React.useState<string | null>(null);
  const [feedbackNotice, setFeedbackNotice] = React.useState<string | null>(null);

  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  async function handleExport(entry: ChatEntry, format: "docx" | "pdf") {
    const key = `${entry.id}-${format}`;
    setExportingKey(key);
    setExportError(null);
    try {
      const payload: Partial<RecommendResponse> = {
        question: entry.question,
        answer: entry.answer,
        mode: entry.mode,
        generator: entry.generator,
        grounded: entry.grounded,
        report: entry.report ?? undefined,
        citations: entry.citations,
        warnings: entry.warnings,
        unsupported_citations: entry.unsupported_citations,
      };
      if (format === "docx") {
        await downloadReportDocx(payload);
      } else {
        await downloadReportPdf(payload);
      }
    } catch (err: unknown) {
      setExportError(err instanceof Error ? err.message : "Failed to export document.");
    } finally {
      setExportingKey(null);
    }
  }

  async function handleFeedback(entry: ChatEntry, helpful: boolean) {
    try {
      await sendFeedback({ query: entry.question, helpful });
      setEntries((prev) =>
        prev.map((item) =>
          item.id === entry.id ? { ...item, feedbackGiven: helpful ? "up" : "down" } : item,
        ),
      );
      setFeedbackNotice("Feedback recorded to backend feedback log.");
      setTimeout(() => setFeedbackNotice(null), 4000);
    } catch {
      setFeedbackNotice("Could not record feedback (API unreachable).");
      setTimeout(() => setFeedbackNotice(null), 4000);
    }
  }

  async function handleSend(textToSend?: string) {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    setInput("");
    setLoading(true);
    setExportError(null);

    const id = `REC-${Date.now()}`;
    try {
      const response: RecommendResponse = await recommend({
        query,
        top_k: Number(topK),
        include_passages: includePassages,
      });

      const entry: ChatEntry = {
        id,
        question: query,
        answer: response.answer,
        citations: response.citations ?? [],
        unsupported_citations: response.unsupported_citations ?? [],
        warnings: response.warnings ?? [],
        notes: response.notes ?? [],
        grounded: response.grounded,
        mode: response.mode,
        generator: response.generator,
        intent: response.intent,
        report: response.report,
        passages: response.passages,
        took_ms: response.took_ms,
        timestamp: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      };

      setEntries((prev) => [entry, ...prev]);

      appendSessionRecord({
        kind: "recommendation",
        title: query.slice(0, 90),
        subtitle: `${entry.citations.length} verified citation(s) · mode: ${entry.mode}`,
        statusLabel: entry.grounded ? "GROUNDED" : "UNVERIFIED REF",
        recommendationPayload: {
          question: entry.question,
          answer: entry.answer,
          mode: entry.mode,
          generator: entry.generator,
          grounded: entry.grounded,
          report: entry.report ?? undefined,
          citations: entry.citations,
          warnings: entry.warnings,
          unsupported_citations: entry.unsupported_citations,
        },
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while querying the BIS Standards engine.";
      setEntries((prev) => [
        {
          id,
          question: query,
          answer: "",
          citations: [],
          unsupported_citations: [],
          warnings: [],
          notes: [],
          grounded: false,
          mode: "error",
          generator: "",
          intent: "",
          timestamp: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
          error: message,
        },
        ...prev,
      ]);
    } finally {
      setLoading(false);
    }
  }

  function copyToClipboard(id: string, text: string) {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  function resetSession() {
    setEntries([]);
    setInput("");
    setExportError(null);
    textareaRef.current?.focus();
  }

  return (
    <div className="space-y-6">
      {/* Query Submission Panel */}
      <section className="rounded-lg border border-ux4g-neutral-200 bg-white p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-ux4g-neutral-200 pb-3">
          <div>
            <h2 className="font-display text-base font-bold text-ux4g-neutral-900">
              Procurement Standards Query Form
            </h2>
            <p className="text-xs text-ux4g-neutral-600">
              Enter a product specification, material requirement, or IS standard question. Every cited IS code is checked against retrieved evidence.
            </p>
          </div>
          {entries.length > 0 && (
            <Button variant="outline" size="sm" onClick={resetSession} disabled={loading}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear Session ({entries.length})
            </Button>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label htmlFor="recommend-query" className="text-xs font-semibold text-ux4g-neutral-800">
              Procurement Requirement / Technical Question
            </Label>
            <Textarea
              id="recommend-query"
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="e.g. Identify applicable Indian Standards for 50W outdoor LED street lights with IP66 enclosure and surge protection."
              rows={3}
              disabled={loading}
              className="resize-y text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Label htmlFor="topk-select" className="text-xs font-semibold text-ux4g-neutral-700">
                  Passages (top-k)
                </Label>
                <select
                  id="topk-select"
                  aria-label="Passages (top-k)"
                  value={topK}
                  onChange={(e) => setTopK(e.target.value)}
                  className="h-8 w-20 rounded border border-ux4g-neutral-300 bg-white px-2 text-xs font-medium text-ux4g-neutral-900 focus:border-ux4g-primary-700 focus:outline-none"
                >
                  {["4", "6", "8", "12"].map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs text-ux4g-neutral-700">
                <input
                  type="checkbox"
                  checked={includePassages}
                  onChange={(e) => setIncludePassages(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-ux4g-neutral-300 accent-ux4g-primary-600"
                />
                Include retrieved evidence passages
              </label>
            </div>

            <Button type="submit" disabled={!input.trim() || loading} className="gap-2">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{loading ? "Analyzing & Grounding…" : "Get Recommendations"}</span>
            </Button>
          </div>
        </form>

        <div className="mt-4 border-t border-ux4g-neutral-200 pt-3">
          <p className="mb-2 text-xs font-semibold text-ux4g-neutral-600">
            Example Procurement Prompts:
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => handleSend(suggestion)}
                disabled={loading}
                className="rounded-md border border-ux4g-neutral-300 bg-ux4g-neutral-50 px-3 py-2 text-left text-xs text-ux4g-neutral-800 transition-colors hover:border-ux4g-primary-600 hover:bg-ux4g-primary-50 hover:text-ux4g-primary-700"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </section>

      {feedbackNotice && (
        <div className="rounded-md border border-ux4g-green-300 bg-ux4g-green-50 px-3 py-2 text-xs font-medium text-ux4g-green-800">
          {feedbackNotice}
        </div>
      )}

      {exportError && (
        <div
          className="rounded-md border border-ux4g-red-300 bg-ux4g-red-50 px-3 py-2 text-xs font-medium text-ux4g-red-900"
          role="alert"
        >
          {exportError}
        </div>
      )}

      {loading && (
        <div className="rounded-lg border border-ux4g-neutral-200 bg-white p-6 text-sm text-ux4g-neutral-700">
          <div className="flex items-center gap-3">
            <Loader2 className="h-5 w-5 animate-spin text-ux4g-primary-600" aria-hidden="true" />
            <div>
              <p className="font-semibold text-ux4g-neutral-900">
                Running Hybrid Retrieval (BM25 + TF-IDF + BGE Dense + Cross-Encoder Reranking)
              </p>
              <p className="text-xs text-ux4g-neutral-600">
                Verifying retrieved IS citations and supersession chains against the curated corpus…
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Recommendation Output History */}
      {entries.length === 0 && !loading ? (
        <div className="rounded-lg border border-dashed border-ux4g-neutral-300 bg-white p-8 text-center">
          <BookOpen className="mx-auto h-8 w-8 text-ux4g-primary-500" aria-hidden="true" />
          <p className="mt-2 font-display text-sm font-bold text-ux4g-neutral-900">
            No recommendation queries submitted yet
          </p>
          <p className="mt-1 text-xs text-ux4g-neutral-600">
            Submit a procurement query above or select an example prompt to inspect retrieved standards, primary vs. allied relationships, and downloadable DOCX/PDF reports.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {entries.map((entry) => (
            <article
              key={entry.id}
              className="overflow-hidden rounded-lg border border-ux4g-neutral-200 bg-white"
            >
              {/* Query Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 px-5 py-3">
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-ux4g-neutral-600">
                    Query · {entry.timestamp}
                  </span>
                  <h3 className="font-display text-sm font-bold text-ux4g-neutral-900 sm:text-base">
                    {entry.question}
                  </h3>
                </div>
                {!entry.error && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant={entry.mode === "llm" ? "default" : "outline"}>
                      {entry.mode === "llm"
                        ? `LLM (${entry.generator || "configured"})`
                        : "Extractive Fallback"}
                    </Badge>
                    {entry.grounded ? (
                      <Badge variant="success" className="gap-1">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Grounded Evidence
                      </Badge>
                    ) : (
                      <Badge variant="warning" className="gap-1">
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        Unverified Reference Detected
                      </Badge>
                    )}
                    {typeof entry.took_ms === "number" && (
                      <span className="text-xs text-ux4g-neutral-600">{formatMs(entry.took_ms)}</span>
                    )}
                  </div>
                )}
              </div>

              {entry.error ? (
                <div className="p-5">
                  <div className="rounded-md border border-ux4g-red-300 bg-ux4g-red-50 p-3 text-sm text-ux4g-red-900">
                    <p className="font-semibold">Request Failed</p>
                    <p className="mt-1 text-xs">{entry.error}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5 p-5">
                  <div className="whitespace-pre-line text-sm leading-relaxed text-ux4g-neutral-800">
                    {entry.answer}
                  </div>

                  {entry.report?.applicable_standards &&
                    entry.report.applicable_standards.length > 0 && (
                      <div className="space-y-2 rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3.5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-ux4g-primary-700">
                          Primary Applicable Standards ({entry.report.applicable_standards.length})
                        </h4>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-ux4g-neutral-300 bg-ux4g-neutral-100 font-semibold text-ux4g-neutral-700">
                                <th className="px-3 py-2">IS Number</th>
                                <th className="px-3 py-2">Standard Title</th>
                                <th className="px-3 py-2">Edition Status</th>
                                <th className="px-3 py-2">Applicability Rationale</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-ux4g-neutral-200 bg-white">
                              {entry.report.applicable_standards.map((s, idx) => (
                                <tr key={`${s.designation}-${idx}`} className="hover:bg-ux4g-primary-50/40">
                                  <td className="px-3 py-2 font-mono font-bold text-ux4g-primary-700">
                                    <Link
                                      href={`/standards/detail?is=${encodeURIComponent(s.designation)}`}
                                      className="hover:underline"
                                    >
                                      {s.designation}
                                    </Link>
                                  </td>
                                  <td className="px-3 py-2 text-ux4g-neutral-900">{s.title}</td>
                                  <td className="px-3 py-2">
                                    <Badge variant={s.status === "superseded" ? "warning" : "success"}>
                                      {s.status || "current"}
                                    </Badge>
                                  </td>
                                  <td className="px-3 py-2 text-ux4g-neutral-700">{s.reason}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                  {entry.report?.related_standards &&
                    entry.report.related_standards.length > 0 && (
                      <div className="space-y-2 rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3.5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-ux4g-neutral-800">
                          Related / Allied / Normative Standards ({entry.report.related_standards.length})
                        </h4>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-ux4g-neutral-300 bg-ux4g-neutral-100 font-semibold text-ux4g-neutral-700">
                                <th className="px-3 py-2">IS Number</th>
                                <th className="px-3 py-2">Standard Title</th>
                                <th className="px-3 py-2">Relationship</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-ux4g-neutral-200 bg-white">
                              {entry.report.related_standards.map((r, idx) => (
                                <tr key={`${r.designation}-${idx}`} className="hover:bg-ux4g-primary-50/40">
                                  <td className="px-3 py-2 font-mono font-semibold text-ux4g-primary-700">
                                    <Link
                                      href={`/standards/detail?is=${encodeURIComponent(r.designation)}`}
                                      className="hover:underline"
                                    >
                                      {r.designation}
                                    </Link>
                                  </td>
                                  <td className="px-3 py-2 text-ux4g-neutral-900">{r.title}</td>
                                  <td className="px-3 py-2">
                                    <Badge variant="outline">{r.relationship || "Related"}</Badge>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                  {entry.unsupported_citations.length > 0 && (
                    <div className="rounded-md border border-ux4g-orange-300 border-l-4 border-l-ux4g-orange-600 bg-ux4g-orange-50 p-3 text-xs text-ux4g-orange-900">
                      <p className="flex items-center gap-1.5 font-bold">
                        <AlertTriangle className="h-4 w-4 text-ux4g-orange-800" aria-hidden="true" />
                        Unverified Standard References Stripped
                      </p>
                      <p className="mt-1">
                        The following references were not found in retrieved indexed evidence:{" "}
                        <strong>{entry.unsupported_citations.join(", ")}</strong>.
                      </p>
                    </div>
                  )}

                  {entry.warnings.length > 0 && (
                    <div className="rounded-md border border-ux4g-orange-300 border-l-4 border-l-ux4g-orange-600 bg-ux4g-orange-50 p-3 text-xs text-ux4g-orange-900">
                      <p className="font-bold">Supersession &amp; Compliance Notices</p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4">
                        {entry.warnings.map((w, i) => (
                          <li key={i}>{w}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {entry.citations.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ux4g-neutral-800">
                        <ShieldCheck className="h-3.5 w-3.5 text-ux4g-green-700" aria-hidden="true" />
                        Verified Citations ({entry.citations.length})
                      </h4>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {entry.citations.map((c, i) => (
                          <div
                            key={`${c.designation}-${i}`}
                            className="rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3 text-xs"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/standards/detail?is=${encodeURIComponent(c.designation)}`}
                                className="font-mono font-bold text-ux4g-primary-700 hover:underline"
                              >
                                {c.designation}
                              </Link>
                              <Badge variant={c.is_current ? "success" : "warning"}>
                                {c.is_current ? "Current" : "Superseded"}
                              </Badge>
                            </div>
                            <p className="mt-1 text-ux4g-neutral-700">{c.title}</p>
                            {c.superseded_by && (
                              <p className="mt-1 font-semibold text-ux4g-orange-900">
                                Replaced by {c.superseded_by}
                              </p>
                            )}
                            {c.archive_url && (
                              <a
                                href={c.archive_url}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="mt-1.5 inline-flex items-center gap-1 font-medium text-ux4g-primary-700 hover:underline"
                              >
                                Source archive <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {entry.passages && entry.passages.length > 0 && (
                    <details className="rounded-md border border-ux4g-neutral-200 bg-ux4g-neutral-50 p-3 text-xs">
                      <summary className="cursor-pointer font-semibold text-ux4g-primary-700">
                        Inspect Retrieved Corpus Passages ({entry.passages.length})
                      </summary>
                      <div className="mt-2.5 space-y-2">
                        {entry.passages.map((p, idx) => (
                          <div
                            key={p.id || idx}
                            className="rounded-md border border-ux4g-neutral-200 bg-white p-2.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono font-semibold text-ux4g-primary-700">
                                {p.designation}
                              </span>
                              <span className="text-[11px] text-ux4g-neutral-500">
                                Rank #{idx + 1} · Score {p.score.toFixed(4)}
                              </span>
                            </div>
                            <p className="mt-1 text-ux4g-neutral-700">{truncate(p.text, 320)}</p>
                          </div>
                        ))}
                      </div>
                    </details>
                  )}

                  <Separator />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={exportingKey !== null}
                        onClick={() => handleExport(entry, "docx")}
                      >
                        {exportingKey === `${entry.id}-docx` ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <FileText className="h-3.5 w-3.5 text-ux4g-primary-600" aria-hidden="true" />
                        )}
                        Export DOCX
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={exportingKey !== null}
                        onClick={() => handleExport(entry, "pdf")}
                      >
                        {exportingKey === `${entry.id}-pdf` ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <FileText className="h-3.5 w-3.5 text-ux4g-red-700" aria-hidden="true" />
                        )}
                        Export PDF
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(entry.id, entry.answer)}
                      >
                        {copiedId === entry.id ? (
                          <Check className="h-3.5 w-3.5 text-ux4g-green-700" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {copiedId === entry.id ? "Copied" : "Copy Text"}
                      </Button>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-ux4g-neutral-600">
                      <span>Was this helpful?</span>
                      <Button
                        variant={entry.feedbackGiven === "up" ? "default" : "outline"}
                        size="sm"
                        className="h-7 px-2"
                        onClick={() => handleFeedback(entry, true)}
                        aria-label="Mark recommendation helpful"
                      >
                        <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                      <Button
                        variant={entry.feedbackGiven === "down" ? "destructive" : "outline"}
                        size="sm"
                        className="h-7 px-2"
                        onClick={() => handleFeedback(entry, false)}
                        aria-label="Mark recommendation not helpful"
                      >
                        <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
