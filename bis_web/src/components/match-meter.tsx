"use client";

import { cn } from "@/lib/utils";

/**
 * Horizontal match-strength bar reporting relative rank score as a share of the top hit.
 */
export function MatchMeter({
  value,
  className,
  label = true,
}: {
  value: number;
  className?: string;
  label?: boolean;
}) {
  const pct = Math.round(value * 100);
  const tone =
    pct >= 80
      ? "bg-ux4g-green-700"
      : pct >= 50
        ? "bg-ux4g-primary-600"
        : "bg-ux4g-neutral-500";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="h-1.5 w-24 overflow-hidden rounded-sm bg-ux4g-neutral-200">
        <div
          className={cn("h-full transition-all", tone)}
          style={{ width: `${Math.max(4, pct)}%` }}
        />
      </div>
      {label ? (
        <span className="whitespace-nowrap text-xs font-medium text-ux4g-neutral-600">
          {pct}% of best
        </span>
      ) : null}
    </div>
  );
}
