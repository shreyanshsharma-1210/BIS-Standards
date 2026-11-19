"use client";

import {
  Activity,
  BarChart3,
  Database,
  Layers,
  Scale,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as ChartTooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  health,
  listStandards,
  STANDARDS_PAGE_LIMIT,
  type Health,
  type StandardsPage,
} from "@/lib/api";
import {
  byDecade,
  cleanDivisionName,
  countBy,
  dedupeCanonicalStandards,
  formatMs,
  formatNumber,
  shortDivisionName,
} from "@/lib/format";

const GOV_CHART_PALETTE = [
  "#173B65",
  "#315F8C",
  "#116B2D",
  "#8A5A00",
  "#5C89B6",
  "#4F6070",
  "#0F2947",
  "#B45309",
  "#334155",
  "#1E4D7B",
];

export default function DashboardPage() {
  const [healthData, setHealthData] = React.useState<Health | null>(null);
  const [standardsPage, setStandardsPage] = React.useState<StandardsPage | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [selectedDivision, setSelectedDivision] = React.useState("");
  const [queryFilter, setQueryFilter] = React.useState("");

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      health(),
      listStandards({ limit: STANDARDS_PAGE_LIMIT, current_only: false }),
    ])
      .then(([h, s]) => {
        if (!active) return;
        setHealthData(h);
        setStandardsPage(s);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load dashboard telemetry.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const canonicalRows = React.useMemo(
    () => dedupeCanonicalStandards(standardsPage?.standards ?? []),
    [standardsPage],
  );

  const divisionList = React.useMemo(() => {
    return countBy(canonicalRows, (r) => cleanDivisionName(r.division) || "Unclassified");
  }, [canonicalRows]);

  const filteredRows = React.useMemo(() => {
    const q = queryFilter.trim().toLowerCase();
    return canonicalRows.filter((r) => {
      const divClean = cleanDivisionName(r.division) || "Unclassified";
      if (selectedDivision && divClean !== selectedDivision) return false;
      if (q) {
        const hay = `${r.designation} ${r.title} ${r.committee} ${divClean}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [canonicalRows, selectedDivision, queryFilter]);

  const divisionChartData = React.useMemo(() => {
    return countBy(filteredRows, (r) => cleanDivisionName(r.division) || "Unclassified")
      .slice(0, 12)
      .map((item) => ({
        ...item,
        shortLabel: shortDivisionName(item.label, 24),
      }));
  }, [filteredRows]);

  const decadeData = React.useMemo(() => byDecade(filteredRows), [filteredRows]);

  const committeeData = React.useMemo(
    () => countBy(filteredRows, (r) => r.committee).slice(0, 10),
    [filteredRows],
  );

  const statusData = React.useMemo(() => {
    const current = filteredRows.filter((r) => r.is_current).length;
    const superseded = filteredRows.length - current;
    return [
      { name: "Current Standards", value: current, color: "#128937" },
      { name: "Superseded Standards", value: superseded, color: "#FA8C16" },
    ];
  }, [filteredRows]);

  const qcoRows = React.useMemo(() => {
    if (!healthData?.qco) return [];
    const q = healthData.qco;
    return [
      { state: "VERIFIED", count: q.verified_count ?? 0, note: "Verified active Gazette/BIS order" },
      { state: "NOT_APPLICABLE", count: q.not_applicable_count ?? 0, note: "Voluntary standard (outside QCO)" },
      { state: "SUPERSEDED_OR_CHANGED", count: q.superseded_count ?? 0, note: "Replaced by newer standard" },
      { state: "NOT_FOUND", count: q.not_found_count ?? 0, note: "No QCO notification matched" },
      { state: "AMBIGUOUS", count: q.ambiguous_count ?? 0, note: "Conditional/partial product scope" },
      { state: "SEED_UNVERIFIED", count: q.seed_unverified_count ?? 0, note: "Requires manual Gazette check" },
    ].filter((r) => r.count > 0);
  }, [healthData]);

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Corpus Analytics & Diagnostics" }]} />

      <PageHeader
        tag="Coverage & Diagnostics"
        icon={BarChart3}
        title="Corpus Coverage, QCO Audit & Engine Diagnostics"
        description="Quantitative inspection of deduplicated Indian Standards across technical divisions, publication decades, QCO verification breakdown, and live FastAPI retrieval state."
      />

      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Dashboard data unavailable</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : loading ? (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
          <Skeleton className="h-72 w-full" />
        </div>
      ) : (
        <>
          {/* KPI Strip */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-ux4g-neutral-200 bg-white shadow-none">
              <CardContent className="p-4">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-ux4g-neutral-600">
                  <span>Canonical Standards</span>
                  <Database className="h-4 w-4 text-ux4g-primary-600" aria-hidden="true" />
                </div>
                <p className="mt-1 text-2xl font-bold text-ux4g-primary-700">
                  {formatNumber(filteredRows.length)}
                </p>
                <p className="text-xs text-ux4g-neutral-600">
                  Canonical KB: {formatNumber(healthData?.corpus.knowledge_base_standards ?? canonicalRows.length)} ({formatNumber(healthData?.corpus.standards ?? canonicalRows.length)} unmerged rows)
                </p>
              </CardContent>
            </Card>

            <Card className="border-ux4g-neutral-200 bg-white shadow-none">
              <CardContent className="p-4">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-ux4g-neutral-600">
                  <span>Current vs Superseded</span>
                  <ShieldCheck className="h-4 w-4 text-ux4g-green-600" aria-hidden="true" />
                </div>
                <p className="mt-1 text-2xl font-bold text-ux4g-green-800">
                  {formatNumber(statusData[0]?.value ?? 0)}
                </p>
                <p className="text-xs text-ux4g-neutral-600">
                  {formatNumber(statusData[1]?.value ?? 0)} superseded in filtered view
                </p>
              </CardContent>
            </Card>

            <Card className="border-ux4g-neutral-200 bg-white shadow-none">
              <CardContent className="p-4">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-ux4g-neutral-600">
                  <span>Active Chunks &amp; Divisions</span>
                  <Layers className="h-4 w-4 text-ux4g-primary-600" aria-hidden="true" />
                </div>
                <p className="mt-1 text-2xl font-bold text-ux4g-primary-700">
                  {formatNumber(healthData?.corpus.chunks ?? 0)}
                </p>
                <p className="text-xs text-ux4g-neutral-600">
                  {formatNumber(divisionList.length)} cleaned technical divisions
                </p>
              </CardContent>
            </Card>

            <Card className="border-ux4g-neutral-200 bg-white shadow-none">
              <CardContent className="p-4">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-ux4g-neutral-600">
                  <span>QCO Audit Index</span>
                  <Scale className="h-4 w-4 text-ux4g-primary-600" aria-hidden="true" />
                </div>
                <p className="mt-1 text-2xl font-bold text-ux4g-primary-700">
                  {formatNumber(healthData?.qco.entries ?? 0)} entries
                </p>
                <p className="text-xs text-ux4g-neutral-600">
                  {healthData?.qco.verified_count ?? 0} VERIFIED mandatory QCOs
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Interactive Analytics Filter Bar */}
          <Card className="border-ux4g-neutral-200 bg-white shadow-none">
            <CardContent className="flex flex-wrap items-center gap-3 pt-4">
              <div className="relative min-w-[220px] flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ux4g-neutral-500"
                  aria-hidden="true"
                />
                <Input
                  aria-label="Filter dashboard charts"
                  value={queryFilter}
                  onChange={(e) => setQueryFilter(e.target.value)}
                  placeholder="Slice charts by IS number, title keyword, or committee..."
                  className="h-9 border-ux4g-neutral-300 bg-white pl-9 text-sm"
                />
              </div>

              <select
                aria-label="Slice dashboard by division"
                value={selectedDivision}
                onChange={(e) => setSelectedDivision(e.target.value)}
                className="h-9 max-w-[280px] rounded-md border border-ux4g-neutral-300 bg-white px-3 text-sm text-ux4g-neutral-900 focus:outline-none focus:ring-2 focus:ring-ux4g-primary-600"
              >
                <option value="">All Clean Divisions ({divisionList.length})</option>
                {divisionList.map((d) => (
                  <option key={d.label} value={d.label}>
                    {d.label} ({d.count})
                  </option>
                ))}
              </select>

              {selectedDivision || queryFilter ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedDivision("");
                    setQueryFilter("");
                  }}
                  className="gap-1 text-xs"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear Slice
                </Button>
              ) : null}
            </CardContent>
          </Card>

          {/* Charts Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Division Bar Chart */}
            <Card className="border-ux4g-neutral-200 bg-white shadow-none">
              <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
                <CardTitle className="text-sm font-bold text-ux4g-neutral-900">
                  Standards Distribution by Technical Division (Top 12)
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="h-[320px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={divisionChartData}
                      layout="vertical"
                      margin={{ top: 5, right: 32, left: 10, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                      <XAxis type="number" tick={{ fontSize: 11, fill: "#525252" }} />
                      <YAxis
                        type="category"
                        dataKey="shortLabel"
                        width={165}
                        tick={{ fontSize: 11, fill: "#171717" }}
                      />
                      <ChartTooltip
                        formatter={(value) => [`${String(value ?? 0)} standards`, "Count"]}
                        labelFormatter={(_, payload) =>
                          String(payload?.[0]?.payload?.label ?? "")
                        }
                      />
                      <Bar dataKey="count" radius={[0, 3, 3, 0]}>
                        {divisionChartData.map((_, i) => (
                          <Cell
                            key={i}
                            fill={GOV_CHART_PALETTE[i % GOV_CHART_PALETTE.length]}
                          />
                        ))}
                        <LabelList dataKey="count" position="right" fontSize={11} fill="#171717" />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Publication Decade Timeline */}
            <Card className="border-ux4g-neutral-200 bg-white shadow-none">
              <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
                <CardTitle className="text-sm font-bold text-ux4g-neutral-900">
                  Standards Publication Volume by Decade
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="h-[320px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={decadeData} margin={{ top: 16, right: 16, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                      <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#171717" }} />
                      <YAxis tick={{ fontSize: 11, fill: "#525252" }} />
                      <ChartTooltip formatter={(value) => [`${String(value ?? 0)} standards`, "Published"]} />
                      <Bar dataKey="count" fill="#4A2BC2" radius={[3, 3, 0, 0]}>
                        <LabelList dataKey="count" position="top" fontSize={11} fill="#171717" />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Currency Pie + QCO Verification States + Top Committees */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="border-ux4g-neutral-200 bg-white shadow-none">
              <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
                <CardTitle className="text-sm font-bold text-ux4g-neutral-900">
                  Current vs Superseded Ratio
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={2}
                      >
                        {statusData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="border-ux4g-neutral-200 bg-white shadow-none">
              <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
                <CardTitle className="text-sm font-bold text-ux4g-neutral-900">
                  QCO Evidence Audit Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-100 font-semibold text-ux4g-neutral-700">
                        <th className="px-3 py-2">Audit State</th>
                        <th className="px-3 py-2 text-right">Count</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ux4g-neutral-200">
                      {qcoRows.map((row) => (
                        <tr key={row.state}>
                          <td className="px-3 py-2">
                            <p className="font-mono font-bold text-ux4g-primary-700">{row.state}</p>
                            <p className="text-[11px] text-ux4g-neutral-600">{row.note}</p>
                          </td>
                          <td className="px-3 py-2 text-right font-mono font-bold text-ux4g-neutral-900">
                            {row.count}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card className="border-ux4g-neutral-200 bg-white shadow-none">
              <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
                <CardTitle className="text-sm font-bold text-ux4g-neutral-900">
                  Top Technical Committees
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-100 font-semibold text-ux4g-neutral-700">
                        <th className="px-3 py-2">Committee</th>
                        <th className="px-3 py-2 text-right">Standards</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ux4g-neutral-200">
                      {committeeData.map((c) => (
                        <tr key={c.label}>
                          <td className="px-3 py-2 font-medium text-ux4g-neutral-800">{c.label}</td>
                          <td className="px-3 py-2 text-right font-mono font-bold text-ux4g-primary-700">
                            {c.count}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Collapsible Technical Diagnostics */}
          {healthData ? (
            <details className="rounded-md border border-ux4g-neutral-200 bg-white">
              <summary className="flex cursor-pointer items-center justify-between bg-ux4g-neutral-50 px-4 py-3 text-xs font-bold uppercase tracking-wide text-ux4g-primary-700">
                <span className="inline-flex items-center gap-2">
                  <Activity className="h-4 w-4 text-ux4g-primary-600" aria-hidden="true" />
                  Runtime Engine &amp; Index Diagnostics (v{healthData.version})
                </span>
                <Badge variant={healthData.status === "ok" ? "success" : "warning"}>
                  Status: {healthData.status}
                </Badge>
              </summary>
              <div className="grid gap-4 border-t border-ux4g-neutral-200 p-4 text-xs sm:grid-cols-3">
                <div>
                  <p className="font-semibold text-ux4g-neutral-600">Dense Index &amp; Embedder</p>
                  <p className="mt-0.5 font-mono text-ux4g-neutral-900">
                    {healthData.retrieval.dense_enabled ? "Enabled" : "Disabled"} ·{" "}
                    {healthData.retrieval.embedder}
                  </p>
                  <p className="text-ux4g-neutral-600">
                    Vectors: {formatNumber(healthData.retrieval.vectors)} · BM25 chunks:{" "}
                    {formatNumber(healthData.retrieval.bm25_chunks)}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-ux4g-neutral-600">Reranker &amp; LLM Mode</p>
                  <p className="mt-0.5 font-mono text-ux4g-neutral-900">
                    Reranker: {healthData.retrieval.reranker}
                  </p>
                  <p className="text-ux4g-neutral-600">
                    LLM: {healthData.llm.is_llm ? `${healthData.llm.provider} (${healthData.llm.model ?? ""})` : "Extractive Fallback Mode"}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-ux4g-neutral-600">Lifecycle Timing &amp; Path</p>
                  <p className="mt-0.5 font-mono text-ux4g-neutral-900">
                    Startup: {formatMs(healthData.startup_ms)} · Uptime:{" "}
                    {Math.round(healthData.uptime_s)}s
                  </p>
                  <p className="truncate font-mono text-[11px] text-ux4g-neutral-600" title={healthData.corpus.data_dir}>
                    {healthData.corpus.data_dir}
                  </p>
                </div>
              </div>
            </details>
          ) : null}
        </>
      )}
    </div>
  );
}
