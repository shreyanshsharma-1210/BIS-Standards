"use client";

import { cn } from "@/lib/utils";

/** Semicircular compliance score gauge (0..1 deterministic ratio). */
export function ScoreGauge({
  score,
  label,
  color = "#4A2BC2",
  sublabel,
  className,
}: {
  score: number;
  label?: string;
  color?: string;
  sublabel?: string;
  className?: string;
}) {
  const clamped = Math.min(1, Math.max(0, score));
  const radius = 80;
  const cx = 100;
  const cy = 100;
  const circumference = Math.PI * radius;
  const filled = circumference * clamped;

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <svg
        viewBox="0 0 200 118"
        className="h-[130px] w-[220px]"
        role="img"
        aria-label={`Compliance score ${Math.round(clamped * 100)} out of 100`}
      >
        <path
          d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
          fill="none"
          stroke="#E5E5E5"
          strokeWidth={16}
          strokeLinecap="butt"
        />
        <path
          d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
          fill="none"
          stroke={color}
          strokeWidth={16}
          strokeLinecap="butt"
          strokeDasharray={`${filled} ${circumference}`}
        />
        <text
          x={cx}
          y={cy - 18}
          textAnchor="middle"
          className="fill-ux4g-neutral-900 font-display text-[34px] font-bold"
        >
          {Math.round(clamped * 100)}
        </text>
        <text
          x={cx}
          y={cy - 2}
          textAnchor="middle"
          className="fill-ux4g-neutral-600 text-[11px]"
        >
          out of 100
        </text>
      </svg>
      {label ? (
        <p className="text-center text-sm font-bold tracking-tight text-ux4g-neutral-900">
          {label}
        </p>
      ) : null}
      {sublabel ? (
        <p className="text-center text-xs text-ux4g-neutral-600">{sublabel}</p>
      ) : null}
    </div>
  );
}
