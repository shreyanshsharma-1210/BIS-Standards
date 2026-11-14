"use client";

import {
  ArrowRight,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  ExternalLink,
  FileSearch,
  FileSpreadsheet,
  MessageSquare,
  Search,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";

import { SearchBar } from "@/components/search-bar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { health, type Health } from "@/lib/api";
import { formatNumber } from "@/lib/format";

const PORTAL_SERVICES = [
  {
    kicker: "Discovery",
    href: "/search",
    title: "Search Standards",
    description:
      "Hybrid BM25, TF-IDF, and BGE dense retrieval with division filters, supersession flags, and product PDF matching.",
    action: "Open Standards Search",
    icon: Search,
  },
  {
    kicker: "Advisory",
    href: "/chat",
    title: "AI Recommendations",
    description:
      "Citation-verified procurement guidance anchored strictly to retrieved corpus passages with offline extractive fallback.",
    action: "Open Guided Assistant",
    icon: MessageSquare,
  },
  {
    kicker: "Verification",
    href: "/compliance",
    title: "Product Compliance",
    description:
      "Deterministic SI-unit clause evaluation and QCO checks enforcing strict separation of UNKNOWN from PASS.",
    action: "Evaluate Product",
    icon: ClipboardCheck,
  },
  {
    kicker: "RFP / Tender",
    href: "/upload",
    title: "Tender Analysis",
    description:
      "Upload PDF, DOCX, or TXT tender clauses to generate requirement-wise compliance matrices and gap reports.",
    action: "Analyse Tender Document",
    icon: FileSearch,
  },
  {
    kicker: "Registry",
    href: "/standards",
    title: "Standards Catalogue",
    description:
      "Browse, filter, sort, and export CSV records across deduplicated current and superseded Indian Standards.",
    action: "Browse Catalogue",
    icon: BookOpen,
  },
  {
    kicker: "Deliverables",
    href: "/reports",
    title: "Reports & Exports",
    description:
      "Inspect session analysis history and download formatted DOCX, PDF, and compliance matrix deliverables.",
    action: "View Export Register",
    icon: FileSpreadsheet,
  },
] as const;

const FEATURED_STANDARDS = [
  {
    is: "IS 694:2010",
    scope: "PVC Insulated Cables (up to 1100 V)",
    edition: "Current",
    qco: "VERIFIED",
  },
  {
    is: "IS 269:2015",
    scope: "Ordinary Portland Cement (33/43/53 Grade)",
    edition: "Current",
    qco: "VERIFIED",
  },
  {
    is: "IS 8112:1989",
    scope: "43 Grade OPC (Legacy Reference)",
    edition: "Superseded",
    qco: "SUPERSEDED",
  },
] as const;

const SAMPLE_SEARCHES = [
  "IS 694:2010",
  "IS 269:2015",
  "drinking water quality limits",
  "LED street lighting luminaires",
];

export default function HomePage() {
  const router = useRouter();
  const [healthData, setHealthData] = React.useState<Health | null>(null);
  const [loadingHealth, setLoadingHealth] = React.useState(true);

  React.useEffect(() => {
    let active = true;
    health()
      .then((res) => {
        if (active) setHealthData(res);
      })
      .catch(() => {
        // Offline / degraded state handled gracefully
      })
      .finally(() => {
        if (active) setLoadingHealth(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function runSearch(target: string) {
    const cleaned = target.trim();
    if (!cleaned) return;
    router.push(`/search?q=${encodeURIComponent(cleaned)}`);
  }

  return (
    <div className="space-y-8">
      {/* 1. National Portal-Inspired Search-First Banner (No blueprint grid or SaaS pills) */}
      <section className="rounded border border-ux4g-neutral-200 border-t-4 border-t-ux4g-primary-700 bg-white px-6 py-7 sm:px-8">
        <div className="max-w-4xl space-y-4">
          <h1 className="font-display text-2xl font-bold tracking-tight text-ux4g-primary-700 sm:text-3xl">
            Find Applicable Indian Standards &amp; Verify Procurement Compliance
          </h1>
          <p className="text-sm leading-relaxed text-ux4g-neutral-600 sm:text-base">
            Search the curated BIS standards corpus by IS designation, product description, or
            technical parameter, or evaluate tender documents against deterministic SI-unit rules and
            audited QCO records.
          </p>

          <SearchBar size="hero" onSubmit={runSearch} />

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-bold uppercase tracking-wide text-ux4g-neutral-700">
              Frequent Queries:
            </span>
            {SAMPLE_SEARCHES.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => runSearch(sample)}
                className="rounded border border-ux4g-neutral-200 bg-ux4g-neutral-100 px-2.5 py-1 text-xs font-medium text-ux4g-primary-700 transition-colors hover:border-ux4g-primary-500 hover:bg-ux4g-primary-50"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. MyGov-Inspired Verified Corpus Statistics Highlight Strip */}
      <section aria-label="Verified Corpus Highlights" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded border border-ux4g-neutral-200 border-l-4 border-l-ux4g-primary-500 bg-white px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ux4g-neutral-600">
            Canonical Standards
          </p>
          {loadingHealth ? (
            <Skeleton className="mt-2 h-7 w-24" />
          ) : (
            <p className="mt-1 font-display text-2xl font-bold text-ux4g-primary-700">
              {healthData ? formatNumber(healthData.corpus.standards) : "1,000"}
            </p>
          )}
          <p className="mt-0.5 text-xs text-ux4g-neutral-600">
            {healthData
              ? `${formatNumber(healthData.corpus.current)} Current · ${formatNumber(healthData.corpus.superseded)} Superseded`
              : "820 Current · 180 Superseded"}
          </p>
        </div>

        <div className="rounded border border-ux4g-neutral-200 border-l-4 border-l-ux4g-primary-500 bg-white px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ux4g-neutral-600">
            Indexed Passages
          </p>
          {loadingHealth ? (
            <Skeleton className="mt-2 h-7 w-24" />
          ) : (
            <p className="mt-1 font-display text-2xl font-bold text-ux4g-primary-700">
              {healthData ? formatNumber(healthData.corpus.chunks) : "24,353"}
            </p>
          )}
          <p className="mt-0.5 text-xs text-ux4g-neutral-600">
            Across {healthData ? healthData.corpus.divisions : 16} BIS Technical Divisions
          </p>
        </div>

        <div className="rounded border border-ux4g-neutral-200 border-l-4 border-l-ux4g-primary-500 bg-white px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ux4g-neutral-600">
            Audited QCO Entries
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-ux4g-primary-700">44</p>
          <p className="mt-0.5 text-xs text-ux4g-neutral-600">
            33 Verified Mandatory Orders (Offline Index)
          </p>
        </div>

        <div className="rounded border border-ux4g-neutral-200 border-l-4 border-l-ux4g-primary-500 bg-white px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ux4g-neutral-600">
            Retrieval Engine
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-ux4g-primary-700">
            {healthData?.retrieval.dense_enabled ? "Hybrid RRF" : "Lexical Ready"}
          </p>
          <p className="mt-0.5 text-xs text-ux4g-neutral-600">
            BM25 + TF-IDF + BGE Dense + MiniLM
          </p>
        </div>
      </section>

      {/* 3. Procurement & Standards Service Directory */}
      <section aria-labelledby="services-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ux4g-neutral-200 pb-2">
          <h2 id="services-heading" className="gov-section-heading">
            Procurement &amp; Standards Services
          </h2>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1 text-xs font-semibold text-ux4g-primary-500 hover:text-ux4g-primary-700 hover:underline"
          >
            <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
            View Corpus Analytics &amp; Diagnostics
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PORTAL_SERVICES.map((svc) => (
            <Card key={svc.href} className="flex flex-col justify-between transition-colors hover:border-ux4g-primary-500">
              <CardHeader className="pb-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ux4g-primary-500">
                  {svc.kicker}
                </p>
                <CardTitle className="flex items-center gap-2 text-base font-bold text-ux4g-primary-700">
                  <svc.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{svc.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between space-y-4">
                <p className="text-sm leading-relaxed text-ux4g-neutral-600">{svc.description}</p>
                <Link
                  href={svc.href}
                  className="inline-flex items-center gap-1 text-xs font-bold text-ux4g-primary-700 hover:text-ux4g-primary-500 hover:underline"
                >
                  <span>{svc.action}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 4. Featured Standards & Verification Policy (2-Column Institutional Layout) */}
      <section className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7 overflow-hidden">
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="text-sm font-bold text-ux4g-primary-700">
              Featured Indexed Standards &amp; QCO Status
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Designation</TableHead>
                  <TableHead>Scope Summary</TableHead>
                  <TableHead>Edition</TableHead>
                  <TableHead>QCO Audit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {FEATURED_STANDARDS.map((item) => (
                  <TableRow key={item.is}>
                    <TableCell className="font-mono text-xs font-bold text-ux4g-primary-700">
                      <Link
                        href={`/standards/detail?is=${encodeURIComponent(item.is)}`}
                        className="hover:underline"
                      >
                        {item.is}
                      </Link>
                    </TableCell>
                    <TableCell className="text-xs sm:text-sm">{item.scope}</TableCell>
                    <TableCell>
                      <Badge variant={item.edition === "Current" ? "success" : "warning"}>
                        {item.edition}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={item.qco === "VERIFIED" ? "success" : "warning"}>
                        {item.qco}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="text-sm font-bold text-ux4g-primary-700">
              Verification Policy &amp; Operational Advisories
            </CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-ux4g-neutral-200 pt-2 text-xs leading-relaxed text-ux4g-neutral-600 sm:text-sm">
            <div className="py-3">
              <strong className="block font-semibold text-ux4g-primary-700">
                Strict UNKNOWN != PASS Epistemic Gate
              </strong>
              Missing thresholds or unverified units remain tagged UNKNOWN and deterministically cap
              compliance grades below FULLY COMPLIANT.
            </div>
            <div className="py-3">
              <strong className="block font-semibold text-ux4g-primary-700">
                QCO Audit Scope Transparency
              </strong>
              QCO statuses reflect 44 offline audited entries (33 VERIFIED, 6 NOT_APPLICABLE, 2
              SUPERSEDED_OR_CHANGED, 2 NOT_FOUND, 1 AMBIGUOUS).
            </div>
            <div className="py-3">
              <strong className="block font-semibold text-ux4g-primary-700">
                Authoritative Verification
              </strong>
              Always cross-check Gazette notifications at{" "}
              <a
                href="https://www.bis.gov.in/"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-0.5 font-semibold text-ux4g-primary-500 underline"
              >
                bis.gov.in
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                <span className="sr-only">(opens in new tab)</span>
              </a>
              .
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
