"use client";

import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  ClipboardCheck,
  ExternalLink,
  Search,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import * as React from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { getStandard, type StandardDetail } from "@/lib/api";
import { cleanDivisionName, cleanSupersededBy } from "@/lib/format";

function StandardDetailContent() {
  const params = useSearchParams();
  const isCode = params.get("is")?.trim() ?? "";

  const [detail, setDetail] = React.useState<StandardDetail | null>(null);
  const [loading, setLoading] = React.useState(Boolean(isCode));
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!isCode) {
      setLoading(false);
      setDetail(null);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    getStandard(isCode)
      .then((res) => {
        if (!active) return;
        setDetail(res);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : `Could not load ${isCode}.`);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isCode]);

  if (!isCode) {
    return (
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { label: "Standards Catalogue", href: "/standards" },
            { label: "Standard Detail" },
          ]}
        />
        <EmptyState
          icon={BookOpen}
          title="No Indian Standard designation specified"
          hint="Select a standard from the Indian Standards Catalogue or search results to view its full metadata and supersession details."
          action={
            <Link
              href="/standards"
              className="inline-flex items-center gap-1.5 rounded-md bg-ux4g-primary-600 px-4 py-2 text-xs font-semibold text-white hover:bg-ux4g-primary-700"
            >
              Browse Standards Catalogue
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Standards Catalogue", href: "/standards" },
          { label: isCode },
        ]}
      />

      <PageHeader
        tag="Standard Record"
        icon={BookOpen}
        title={detail?.designation || isCode}
        description={detail?.title || "Inspect indexed standard metadata, technical committee, supersession status, and related BIS standards."}
      >
        <Link
          href="/standards"
          className="inline-flex items-center gap-1.5 rounded border border-ux4g-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-ux4g-primary-700 hover:bg-ux4g-primary-50/40"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Catalogue
        </Link>
      </PageHeader>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-36 w-full" />
          <Skeleton className="h-44 w-full" />
        </div>
      ) : error ? (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Unable to retrieve standard details</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : detail ? (
        <div className="space-y-5">
          {!detail.is_current ? (
            <Alert variant="warning">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Superseded or Withdrawn Indian Standard</AlertTitle>
              <AlertDescription className="space-y-1">
                <p>
                  <span className="font-mono font-bold">{detail.designation}</span> is marked as{" "}
                  <span className="font-semibold">{detail.status || "Superseded"}</span> in the
                  indexed dataset.
                </p>
                {cleanSupersededBy(detail.supersession?.replacement_designation) ? (
                  <p>
                    Recommended replacement:{" "}
                    {detail.supersession?.in_dataset ? (
                      <Link
                        href={`/standards/detail?is=${encodeURIComponent(
                          cleanSupersededBy(detail.supersession.replacement_designation),
                        )}`}
                        className="font-mono font-bold text-ux4g-primary-700 underline"
                      >
                        {cleanSupersededBy(detail.supersession.replacement_designation)}
                      </Link>
                    ) : (
                      <span className="font-mono font-bold">
                        {cleanSupersededBy(detail.supersession?.replacement_designation)}
                      </span>
                    )}
                  </p>
                ) : cleanSupersededBy(detail.superseded_by) ? (
                  <p>
                    Superseded by:{" "}
                    <span className="font-mono font-bold">
                      {cleanSupersededBy(detail.superseded_by)}
                    </span>
                  </p>
                ) : null}
              </AlertDescription>
            </Alert>
          ) : null}

          {/* Structured Registry Metadata Table */}
          <Card className="border-ux4g-neutral-200 bg-white">
            <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-sm font-bold uppercase tracking-wide text-ux4g-neutral-900">
                  Registry Record Metadata
                </CardTitle>
                <div className="flex flex-wrap items-center gap-2">
                  {detail.is_current ? (
                    <Badge variant="success">Current</Badge>
                  ) : (
                    <Badge variant="warning">Superseded</Badge>
                  )}
                  {detail.is_compulsory ? (
                    <Badge variant="default">Mandatory QCO Flagged</Badge>
                  ) : (
                    <Badge variant="muted">Voluntary / General Reference</Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <dl className="divide-y divide-ux4g-neutral-200 text-xs sm:text-sm">
                <div className="grid gap-1 px-4 py-3 sm:grid-cols-4">
                  <dt className="font-semibold text-ux4g-neutral-600">Standard Designation</dt>
                  <dd className="font-mono font-bold text-ux4g-primary-700 sm:col-span-3">
                    {detail.designation}
                  </dd>
                </div>
                <div className="grid gap-1 px-4 py-3 sm:grid-cols-4">
                  <dt className="font-semibold text-ux4g-neutral-600">Official Title</dt>
                  <dd className="font-medium text-ux4g-neutral-900 sm:col-span-3">{detail.title}</dd>
                </div>
                <div className="grid gap-1 px-4 py-3 sm:grid-cols-4">
                  <dt className="font-semibold text-ux4g-neutral-600">Technical Division</dt>
                  <dd className="text-ux4g-neutral-800 sm:col-span-3">
                    {cleanDivisionName(detail.division) || "Unclassified"}
                  </dd>
                </div>
                <div className="grid gap-1 px-4 py-3 sm:grid-cols-4">
                  <dt className="font-semibold text-ux4g-neutral-600">Technical Committee</dt>
                  <dd className="text-ux4g-neutral-800 sm:col-span-3">
                    {detail.committee || "Not recorded"}
                  </dd>
                </div>
                <div className="grid gap-1 px-4 py-3 sm:grid-cols-4">
                  <dt className="font-semibold text-ux4g-neutral-600">Publication Year</dt>
                  <dd className="text-ux4g-neutral-800 sm:col-span-3">
                    {detail.year || "Not recorded"}
                  </dd>
                </div>
                {detail.keywords?.length ? (
                  <div className="grid gap-1 px-4 py-3 sm:grid-cols-4">
                    <dt className="font-semibold text-ux4g-neutral-600">Indexed Keywords</dt>
                    <dd className="flex flex-wrap gap-1.5 sm:col-span-3">
                      {detail.keywords.map((kw) => (
                        <Badge key={kw} variant="outline">
                          {kw}
                        </Badge>
                      ))}
                    </dd>
                  </div>
                ) : null}
                <div className="grid gap-1 px-4 py-3 sm:grid-cols-4">
                  <dt className="font-semibold text-ux4g-neutral-600">Workflow Shortcuts</dt>
                  <dd className="flex flex-wrap items-center gap-3 sm:col-span-3">
                    <Link
                      href={`/search?q=${encodeURIComponent(detail.designation)}`}
                      className="inline-flex items-center gap-1 font-semibold text-ux4g-primary-700 hover:underline"
                    >
                      <Search className="h-3.5 w-3.5" aria-hidden="true" />
                      Retrieve Passages &amp; RAG Summary
                    </Link>
                    <Link
                      href="/compliance"
                      className="inline-flex items-center gap-1 font-semibold text-ux4g-primary-700 hover:underline"
                    >
                      <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Evaluate in Compliance Checker
                    </Link>
                    {detail.archive_url ? (
                      <a
                        href={detail.archive_url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 font-semibold text-ux4g-neutral-700 hover:text-ux4g-primary-700 hover:underline"
                      >
                        Archive Source Document
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          {/* Same-Division Related Standards */}
          {detail.related?.length ? (
            <Card className="border-ux4g-neutral-200 bg-white">
              <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
                <CardTitle className="text-sm font-bold text-ux4g-neutral-900">
                  Related Standards in Same Technical Division ({detail.related.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-100 font-semibold text-ux4g-neutral-700">
                        <th className="px-3 py-2">Designation</th>
                        <th className="px-3 py-2">Title</th>
                        <th className="px-3 py-2">Year</th>
                        <th className="px-3 py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ux4g-neutral-200">
                      {detail.related.map((rel) => (
                        <tr key={rel.designation} className="hover:bg-ux4g-primary-50/40">
                          <td className="px-3 py-2 font-mono font-bold text-ux4g-primary-700">
                            <Link
                              href={`/standards/detail?is=${encodeURIComponent(rel.designation)}`}
                              className="hover:underline"
                            >
                              {rel.designation}
                            </Link>
                          </td>
                          <td className="px-3 py-2 text-ux4g-neutral-800">{rel.title}</td>
                          <td className="px-3 py-2 text-ux4g-neutral-700">{rel.year || "—"}</td>
                          <td className="px-3 py-2">
                            {rel.is_current ? (
                              <Badge variant="success">Current</Badge>
                            ) : (
                              <Badge variant="warning">Superseded</Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default function StandardDetailPage() {
  return (
    <React.Suspense
      fallback={
        <div className="space-y-4">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-44 w-full" />
        </div>
      }
    >
      <StandardDetailContent />
    </React.Suspense>
  );
}
