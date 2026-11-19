"use client";

import { ExternalLink, Quote } from "lucide-react";
import Link from "next/link";

import { MatchMeter } from "@/components/match-meter";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { SearchResult } from "@/lib/api";
import { cleanDivisionName, foundByLabel, matchStrength, truncate } from "@/lib/format";

export function StandardCard({
  result,
  results,
  rank,
}: {
  result: SearchResult;
  results: SearchResult[];
  rank: number;
}) {
  const strength = matchStrength(result, results);
  const division = cleanDivisionName(result.division) || "Unclassified";

  return (
    <Card className="border-ux4g-neutral-200 bg-white transition-colors hover:border-ux4g-primary-400">
      <CardHeader className="gap-2 border-b border-ux4g-neutral-200 pb-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-ux4g-primary-200 bg-ux4g-primary-50 text-xs font-bold text-ux4g-primary-700">
                {rank}
              </span>
              <Link
                href={`/standards/detail?is=${encodeURIComponent(result.designation)}`}
                className="font-mono text-base font-bold tracking-tight text-ux4g-primary-700 hover:underline"
              >
                {result.designation}
              </Link>
            </div>
            <p className="text-sm font-medium leading-snug text-ux4g-neutral-900">{result.title}</p>
          </div>
          <MatchMeter value={strength} />
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{division}</Badge>
          {result.year ? <Badge variant="muted">{result.year}</Badge> : null}
          {result.is_current ? (
            <Badge variant="success">Current</Badge>
          ) : (
            <Badge variant="warning">Superseded</Badge>
          )}
          <span className="text-xs text-ux4g-neutral-600">
            found by {foundByLabel(result.found_by)}
          </span>
        </div>

        {result.text ? (
          <div className="flex gap-2 rounded border-l-2 border-ux4g-primary-600 bg-ux4g-neutral-50 px-3 py-2">
            <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ux4g-neutral-500" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-ux4g-neutral-700 sm:text-sm">
              {truncate(result.text, 260)}
            </p>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <Link
            href={`/standards/detail?is=${encodeURIComponent(result.designation)}`}
            className="font-semibold text-ux4g-primary-700 hover:underline"
          >
            View standard details
          </Link>
          {result.archive_url ? (
            <a
              href={result.archive_url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 font-medium text-ux4g-neutral-600 hover:text-ux4g-primary-700 hover:underline"
            >
              Read source document on archive.org
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
