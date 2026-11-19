"use client";

import {
  AlertTriangle,
  ArrowUpDown,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Search,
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
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { listStandards, STANDARDS_PAGE_LIMIT, type StandardSummary } from "@/lib/api";
import {
  cleanDivisionName,
  dedupeCanonicalStandards,
  formatNumber,
  statusLabel,
} from "@/lib/format";

type SortKey = "designation" | "title" | "division" | "year" | "status";

function csvCell(value: string | number | boolean): string {
  const s = String(value ?? "");
  return `"${s.replace(/"/g, '""')}"`;
}

export default function StandardsPage() {
  const [rows, setRows] = React.useState<StandardSummary[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [searchText, setSearchText] = React.useState("");
  const [divisionFilter, setDivisionFilter] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | "current" | "superseded">("all");
  const [compulsoryOnly, setCompulsoryOnly] = React.useState(false);

  const [sortKey, setSortKey] = React.useState<SortKey>("designation");
  const [sortAsc, setSortAsc] = React.useState(true);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(25);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    listStandards({ limit: STANDARDS_PAGE_LIMIT, current_only: false })
      .then((res) => {
        if (!active) return;
        setRows(dedupeCanonicalStandards(res.standards ?? []));
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load standards directory.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const cleanDivisions = React.useMemo(() => {
    const set = new Set<string>();
    for (const r of rows) {
      const cleaned = cleanDivisionName(r.division);
      if (cleaned) set.add(cleaned);
    }
    return [...set].sort((a, b) => a.localeCompare(b));
  }, [rows]);

  const filtered = React.useMemo(() => {
    const q = searchText.trim().toLowerCase();
    const list = rows.filter((r) => {
      const cleanedDiv = cleanDivisionName(r.division);
      if (divisionFilter && cleanedDiv !== divisionFilter) return false;
      if (statusFilter === "current" && !r.is_current) return false;
      if (statusFilter === "superseded" && r.is_current) return false;
      if (compulsoryOnly && !r.is_compulsory) return false;
      if (q) {
        const hay = `${r.designation} ${r.canonical} ${r.title} ${r.committee} ${cleanedDiv}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "year") {
        cmp = (a.year || 0) - (b.year || 0);
      } else if (sortKey === "division") {
        cmp = cleanDivisionName(a.division).localeCompare(cleanDivisionName(b.division));
      } else if (sortKey === "title") {
        cmp = a.title.localeCompare(b.title);
      } else if (sortKey === "status") {
        cmp = Number(a.is_current) - Number(b.is_current);
      } else {
        cmp = a.designation.localeCompare(b.designation);
      }
      return sortAsc ? cmp : -cmp;
    });

    return sorted;
  }, [rows, searchText, divisionFilter, statusFilter, compulsoryOnly, sortKey, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageSlice = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  React.useEffect(() => {
    setPage(1);
  }, [searchText, divisionFilter, statusFilter, compulsoryOnly, pageSize]);

  function toggleSort(nextKey: SortKey) {
    if (sortKey === nextKey) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(nextKey);
      setSortAsc(true);
    }
  }

  function handleExportCsv() {
    const headers = [
      "Designation",
      "Canonical",
      "Title",
      "Division",
      "Committee",
      "Year",
      "Status",
      "Mandatory QCO Flag",
      "Archive URL",
    ];
    const lines = [
      headers.map(csvCell).join(","),
      ...filtered.map((r) =>
        [
          r.designation,
          r.canonical,
          r.title,
          cleanDivisionName(r.division),
          r.committee,
          r.year || "",
          statusLabel(r),
          r.is_compulsory ? "Yes" : "No",
          r.archive_url,
        ]
          .map(csvCell)
          .join(","),
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bis_standards_catalogue_${filtered.length}_records.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }

  const currentTotal = rows.filter((r) => r.is_current).length;
  const supersededTotal = rows.length - currentTotal;

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Standards Catalogue" }]} />

      <PageHeader
        tag="Canonical Index"
        icon={BookOpen}
        title="Indian Standards Master Catalogue"
        description="Canonical, deduplicated registry of indexed BIS standards across clean technical divisions, committees, publication years, and supersession chains."
      >
        <Button
          variant="outline"
          size="sm"
          onClick={handleExportCsv}
          disabled={loading || filtered.length === 0}
          className="gap-1.5 text-xs"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          Export Filtered CSV ({formatNumber(filtered.length)})
        </Button>
      </PageHeader>

      {/* Summary Bar */}
      {!loading && !error ? (
        <div className="grid gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-ux4g-neutral-200 bg-white px-4 py-3 shadow-ux4g-xs">
            <p className="text-xs font-semibold uppercase tracking-wide text-ux4g-neutral-600">
              Canonical Standards
            </p>
            <p className="mt-1 text-2xl font-bold text-ux4g-primary-700">{formatNumber(rows.length)}</p>
          </div>
          <div className="rounded-lg border border-ux4g-neutral-200 bg-white px-4 py-3 shadow-ux4g-xs">
            <p className="text-xs font-semibold uppercase tracking-wide text-ux4g-neutral-600">
              Current Standards
            </p>
            <p className="mt-1 text-2xl font-bold text-ux4g-green-800">
              {formatNumber(currentTotal)}
            </p>
          </div>
          <div className="rounded-lg border border-ux4g-neutral-200 bg-white px-4 py-3 shadow-ux4g-xs">
            <p className="text-xs font-semibold uppercase tracking-wide text-ux4g-neutral-600">
              Superseded Records
            </p>
            <p className="mt-1 text-2xl font-bold text-ux4g-orange-800">
              {formatNumber(supersededTotal)}
            </p>
          </div>
          <div className="rounded-lg border border-ux4g-neutral-200 bg-white px-4 py-3 shadow-ux4g-xs">
            <p className="text-xs font-semibold uppercase tracking-wide text-ux4g-neutral-600">
              Clean Divisions
            </p>
            <p className="mt-1 text-2xl font-bold text-ux4g-primary-700">
              {formatNumber(cleanDivisions.length)}
            </p>
          </div>
        </div>
      ) : null}

      {/* Filter Bar */}
      <Card className="border-ux4g-neutral-200 bg-white">
        <CardContent className="grid gap-3 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative sm:col-span-2">
            <Search
              className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ux4g-neutral-500"
              aria-hidden="true"
            />
            <Input
              aria-label="Filter standards by IS code, title, or committee"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Filter by IS number, keyword, title, or committee..."
              className="h-9 border-ux4g-neutral-300 bg-white pl-9 text-sm"
            />
          </div>

          <select
            aria-label="Filter by division"
            value={divisionFilter}
            onChange={(e) => setDivisionFilter(e.target.value)}
            className="h-9 rounded-md border border-ux4g-neutral-300 bg-white px-3 text-sm text-ux4g-neutral-900 focus:outline-none focus:ring-2 focus:ring-ux4g-primary-600"
          >
            <option value="">All Divisions ({cleanDivisions.length})</option>
            {cleanDivisions.map((div) => (
              <option key={div} value={div}>
                {div}
              </option>
            ))}
          </select>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by currency status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | "current" | "superseded")
              }
              className="h-9 flex-1 rounded-md border border-ux4g-neutral-300 bg-white px-2.5 text-sm text-ux4g-neutral-900 focus:outline-none focus:ring-2 focus:ring-ux4g-primary-600"
            >
              <option value="all">All Statuses</option>
              <option value="current">Current Only</option>
              <option value="superseded">Superseded Only</option>
            </select>

            <label className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-ux4g-neutral-700">
              <input
                type="checkbox"
                checked={compulsoryOnly}
                onChange={(e) => setCompulsoryOnly(e.target.checked)}
                className="h-3.5 w-3.5 accent-ux4g-primary-600"
              />
              QCO Only
            </label>
          </div>
        </CardContent>
      </Card>

      {error ? (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Unable to load Standards Catalogue</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : loading ? (
        <div className="space-y-2">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No standards match the selected filters"
          hint="Clear your search text or switch division/status filters to view matching Indian Standards."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchText("");
                setDivisionFilter("");
                setStatusFilter("all");
                setCompulsoryOnly(false);
              }}
            >
              Reset All Filters
            </Button>
          }
        />
      ) : (
        <Card className="border-ux4g-neutral-200 bg-white">
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <CardTitle className="text-sm font-bold text-ux4g-neutral-900">
                Showing {formatNumber((safePage - 1) * pageSize + 1)}–
                {formatNumber(Math.min(safePage * pageSize, filtered.length))} of{" "}
                {formatNumber(filtered.length)} matching standards
              </CardTitle>
              <div className="flex items-center gap-2 text-ux4g-neutral-700">
                <span>Rows per page:</span>
                <select
                  aria-label="Rows per page"
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                  className="h-7 rounded border border-ux4g-neutral-300 bg-white px-2 text-xs text-ux4g-neutral-900"
                >
                  {[25, 50, 100].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-100 font-semibold text-ux4g-neutral-700">
                    <th className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => toggleSort("designation")}
                        className="inline-flex items-center gap-1 font-semibold hover:text-ux4g-primary-700"
                      >
                        Designation
                        <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => toggleSort("title")}
                        className="inline-flex items-center gap-1 font-semibold hover:text-ux4g-primary-700"
                      >
                        Title
                        <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => toggleSort("division")}
                        className="inline-flex items-center gap-1 font-semibold hover:text-ux4g-primary-700"
                      >
                        Division
                        <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => toggleSort("year")}
                        className="inline-flex items-center gap-1 font-semibold hover:text-ux4g-primary-700"
                      >
                        Year
                        <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => toggleSort("status")}
                        className="inline-flex items-center gap-1 font-semibold hover:text-ux4g-primary-700"
                      >
                        Status
                        <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th className="px-3 py-2.5">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ux4g-neutral-200">
                  {pageSlice.map((row) => {
                    const divClean = cleanDivisionName(row.division) || "Unclassified";
                    return (
                      <tr key={row.designation} className="hover:bg-ux4g-primary-50/40">
                        <td className="px-3 py-2.5 align-top whitespace-nowrap">
                          <Link
                            href={`/standards/detail?is=${encodeURIComponent(row.designation)}`}
                            className="font-mono font-bold text-ux4g-primary-700 hover:underline"
                          >
                            {row.designation}
                          </Link>
                        </td>
                        <td className="px-3 py-2.5 align-top text-ux4g-neutral-900">
                          <Link
                            href={`/standards/detail?is=${encodeURIComponent(row.designation)}`}
                            className="hover:text-ux4g-primary-700 hover:underline"
                          >
                            {row.title}
                          </Link>
                          {row.committee ? (
                            <p className="mt-0.5 text-[11px] text-ux4g-neutral-600">{row.committee}</p>
                          ) : null}
                        </td>
                        <td className="px-3 py-2.5 align-top text-ux4g-neutral-700">{divClean}</td>
                        <td className="px-3 py-2.5 align-top font-mono text-ux4g-neutral-700">
                          {row.year || "—"}
                        </td>
                        <td className="px-3 py-2.5 align-top">
                          <div className="flex flex-wrap gap-1">
                            {row.is_current ? (
                              <Badge
                                variant="outline"
                                className="whitespace-nowrap border-ux4g-green-300 bg-ux4g-green-50 text-ux4g-green-800"
                              >
                                Current
                              </Badge>
                            ) : (
                              <Badge
                                variant="outline"
                                className="border-ux4g-orange-300 bg-ux4g-orange-50 text-left font-medium text-ux4g-orange-900"
                              >
                                {row.superseded_by
                                  ? `Superseded by ${row.superseded_by}`
                                  : "Superseded"}
                              </Badge>
                            )}
                            {row.is_compulsory ? <Badge variant="outline">QCO</Badge> : null}
                          </div>
                        </td>
                        <td className="px-3 py-2.5 align-top whitespace-nowrap">
                          {row.archive_url ? (
                            <a
                              href={row.archive_url}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex items-center gap-1 text-ux4g-primary-700 hover:underline"
                            >
                              Archive
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="text-ux4g-neutral-400">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ux4g-neutral-200 bg-ux4g-neutral-50 px-4 py-3 text-xs">
              <span className="text-ux4g-neutral-600">
                Page {safePage} of {totalPages}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={safePage <= 1}
                  className="h-7 gap-1 px-2.5 text-xs"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={safePage >= totalPages}
                  className="h-7 gap-1 px-2.5 text-xs"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
