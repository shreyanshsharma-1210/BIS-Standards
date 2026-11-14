import { Map } from "lucide-react";
import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const SITEMAP_GROUPS = [
  {
    title: "Primary Procurement & Standards Workflows",
    links: [
      { href: "/", label: "Portal Overview", desc: "Search-first entry, corpus statistics, and service directory" },
      { href: "/search", label: "Standards Search & AI Recommendation", desc: "Hybrid BM25/TF-IDF/BGE search and product PDF match" },
      { href: "/chat", label: "Guided Standards Assistant", desc: "Multi-turn citation-verified procurement Q&A" },
      { href: "/compliance", label: "Procurement Compliance Evaluator", desc: "Deterministic SI-unit clause evaluation and QCO checks" },
      { href: "/upload", label: "Tender / RFP Compliance Matrix", desc: "Upload PDF/DOCX/TXT tenders and export compliance matrices" },
    ],
  },
  {
    title: "Standards Registry, Reports & Diagnostics",
    links: [
      { href: "/standards", label: "Indian Standards Master Catalogue", desc: "Filter, sort, and export 1,000 deduplicated BIS standards" },
      { href: "/standards/detail?is=IS%20694%3A2010", label: "Standard Record Detail", desc: "Individual IS metadata, supersession, and related standards" },
      { href: "/reports", label: "Session Analysis & Export Register", desc: "Re-export DOCX and PDF deliverables from session runs" },
      { href: "/dashboard", label: "Corpus Coverage & System Diagnostics", desc: "Division distribution, decade trends, QCO breakdown, and API health" },
    ],
  },
  {
    title: "Governance, Help & Accessibility",
    links: [
      { href: "/help", label: "Help & User Guide", desc: "Instructions for search, UNKNOWN != PASS, and exports" },
      { href: "/accessibility", label: "Accessibility Statement", desc: "Text sizing, high-contrast mode, keyboard navigation, WCAG 2.1 AA" },
      { href: "/about", label: "About Project & Team", desc: "AITR Indore B.Tech Major Project team and system architecture" },
      { href: "/disclaimer", label: "Disclaimer & Scope Policy", desc: "Non-official status, corpus scope, and QCO audit policies" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Portal Sitemap" }]} />

      <PageHeader
        tag="Navigation Directory"
        icon={Map}
        title="Portal Sitemap"
        description="Complete directory of all user-accessible workflows, registry views, and governance pages in the BIS AI Standards Engine."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {SITEMAP_GROUPS.map((group) => (
          <Card key={group.title}>
            <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
              <CardTitle className="text-sm font-bold text-ux4g-primary-700">
                {group.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-3">
                {group.links.map((item) => (
                  <li key={item.href} className="border-b border-ux4g-neutral-200 pb-2.5 last:border-b-0 last:pb-0">
                    <Link
                      href={item.href}
                      className="text-sm font-semibold text-ux4g-primary-700 hover:text-ux4g-primary-500 hover:underline"
                    >
                      {item.label}
                    </Link>
                    <p className="mt-0.5 text-xs text-ux4g-neutral-600">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
