/** Presentation helpers. Nothing here calls the API or holds state. */

import type { SearchResult, StandardSummary } from "./api";

/**
 * Relative match strength for a search hit, in 0..1.
 *
 * This exists because the API does **not** return a calibrated confidence, and
 * inventing one would be the single most misleading thing this UI could do.
 * `score` is a reciprocal-rank-fusion value: it depends on how many retrievers
 * fired, on the result-set size, and on the query, so `0.041` is not "4%
 * confident" and rendering it as a percentage would be a fabrication.
 *
 * What can be said honestly is *relative* strength: how this hit compares with
 * the best hit for the same query. The UI labels it as exactly that.
 */
export function matchStrength(result: SearchResult, results: SearchResult[]): number {
  const best = Math.max(...results.map((r) => r.score), 0);
  if (best <= 0) return 0;
  return Math.min(1, Math.max(0, result.score / best));
}

/** Which retrievers found a hit, as a human-readable phrase. */
export function foundByLabel(foundBy: Record<string, number>): string {
  const sources: string[] = [];
  if (foundBy["bm25:chunks"] || foundBy["bm25:standards"]) sources.push("keyword");
  if (foundBy["dense:chunks"]) sources.push("semantic");
  if (foundBy["tfidf:chunks"] || foundBy["tfidf:standards"]) sources.push("tf-idf");
  if (foundBy["exact:standards"]) sources.push("exact code");
  return sources.length ? sources.join(" + ") : "retrieved";
}

export const GRADE_STYLES: Record<string, { badge: string; ring: string; text: string }> = {
  "FULLY COMPLIANT": {
    badge: "bg-ux4g-green-700 text-white",
    ring: "#006C35",
    text: "text-ux4g-green-800",
  },
  "MOSTLY COMPLIANT": {
    badge: "bg-ux4g-blue-700 text-white",
    ring: "#1157CE",
    text: "text-ux4g-blue-800",
  },
  "PARTIALLY COMPLIANT": {
    badge: "bg-ux4g-orange-800 text-white",
    ring: "#AD4E00",
    text: "text-ux4g-orange-900",
  },
  "NON-COMPLIANT": {
    badge: "bg-ux4g-red-700 text-white",
    ring: "#B3251E",
    text: "text-ux4g-red-800",
  },
};

export function gradeStyle(grade: string) {
  return (
    GRADE_STYLES[grade] ?? { badge: "bg-muted text-foreground", ring: "#94a3b8", text: "" }
  );
}

export function scorePercent(score: number): number {
  return Math.round(Math.min(1, Math.max(0, score)) * 100);
}

export function formatMs(ms: number): string {
  if (ms < 1) return "<1 ms";
  if (ms < 10) return `${ms.toFixed(1)} ms`;
  if (ms < 1000) return `${Math.round(ms)} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-IN").format(value);
}

/** Group standards by a key, sorted by count descending. For the dashboard. */
export function countBy<T>(rows: T[], key: (row: T) => string | number | undefined) {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const value = key(row);
    if (value === undefined || value === null || value === "") continue;
    const label = String(value).trim();
    if (!label) continue;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

/**
 * Deduplicate raw `/api/v1/standards` rows by normalized designation so that
 * unmerged knowledge-base entries (which lack `canonical` and `division`) are
 * folded with their authoritative `merged_standards.json` counterparts.
 */
export function dedupeCanonicalStandards(rows: StandardSummary[]): StandardSummary[] {
  const map = new Map<string, StandardSummary>();
  for (const row of rows) {
    const key = (row.designation || row.canonical || "").trim().toLowerCase();
    if (!key) continue;
    const existing = map.get(key);
    if (!existing) {
      map.set(key, row);
      continue;
    }
    const pickRicher =
      (!existing.canonical && Boolean(row.canonical)) ||
      (!existing.division && Boolean(row.division)) ||
      (existing.is_current && !row.is_current);

    const primary = pickRicher ? row : existing;
    const secondary = pickRicher ? existing : row;
    map.set(key, {
      designation: primary.designation || secondary.designation,
      canonical: primary.canonical || secondary.canonical || primary.designation,
      title: primary.title || secondary.title,
      division: primary.division || secondary.division,
      committee: primary.committee || secondary.committee,
      year: primary.year || secondary.year,
      is_current: primary.is_current && secondary.is_current,
      superseded_by: cleanSupersededBy(primary.superseded_by || secondary.superseded_by),
      is_compulsory: primary.is_compulsory || secondary.is_compulsory,
      archive_url: primary.archive_url || secondary.archive_url,
    });
  }
  return [...map.values()].map((row) => ({
    ...row,
    superseded_by: cleanSupersededBy(row.superseded_by),
  })).sort((a, b) => a.designation.localeCompare(b.designation));
}

/**
 * Strip scraped archive.org HTML and boilerplate banner text from `superseded_by`
 * while preserving genuine Indian Standard replacement designations.
 */
export function cleanSupersededBy(raw?: string | null): string {
  if (!raw) return "";
  let text = String(raw).trim();
  if (!text) return "";

  text = text
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&nbsp;/gi, " ");

  if (
    /legally binding document|step out from the old|invent a new india|satyanarayan gangaram pitroda|jawaharlal nehru/i.test(
      text,
    )
  ) {
    const match = text.match(/\bIS\s+\d+(?:[^<\n,;]{0,40})?/i);
    return match ? match[0].trim() : "";
  }

  text = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!text || /^[-–:;/\\]+$/.test(text)) return "";
  return text;
}

/**
 * Strip HTML tags, decode entities, remove archive description artifacts,
 * and collapse whitespace to normalize raw division strings for clean display.
 */
export function cleanDivisionName(raw?: string | null): string {
  if (!raw) return "";

  let text = String(raw).trim();
  if (!text) return "";

  text = text
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&nbsp;/gi, " ");

  if (/<br/i.test(text)) {
    text = text.split(/<br\s*\/?>/i)[0];
  }
  if (/section name:/i.test(text)) {
    text = text.split(/section name:/i)[0];
  }
  if (/designator of/i.test(text)) {
    text = text.split(/designator of/i)[0];
  }

  text = text.replace(/<[^>]+>/g, " ");
  text = text.replace(/^(division\s*:?|department\s*:?)\s*/i, "");
  text = text.replace(/\s+/g, " ").replace(/^[\s:;\-–/]+|[\s:;\-–/]+$/g, "");

  return text;
}

/**
 * Clean and truncate a division name for compact axis rendering,
 * while preserving the full name for tooltip inspection.
 */
export function shortDivisionName(name: string, maxLength = 24): string {
  if (!name || name.length <= maxLength) return name;
  return `${name.slice(0, maxLength - 1).trimEnd()}…`;
}

/**
 * Bucket publication years into decades.
 */
export function byDecade(rows: StandardSummary[]) {
  const buckets = new Map<string, number>();
  for (const row of rows) {
    const year = row.year;
    if (!year || year < 1900) continue;
    const decade = Math.floor(year / 10) * 10;
    const label = `${decade}s`;
    buckets.set(label, (buckets.get(label) ?? 0) + 1);
  }
  return [...buckets.entries()]
    .map(([label, count]) => ({ label, count, decade: parseInt(label, 10) }))
    .sort((a, b) => a.decade - b.decade);
}

export function truncate(text: string, max = 160): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max).trimEnd()}…`;
}

export function statusLabel(row: { is_current: boolean; superseded_by: string }): string {
  if (row.is_current) return "Current";
  const cleaned = cleanSupersededBy(row.superseded_by);
  return cleaned ? `Superseded by ${cleaned}` : "Superseded";
}
