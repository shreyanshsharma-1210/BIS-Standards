import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** Institutional left-accented inner page header band (no SaaS pill tags). */
export function PageHeader({
  title,
  description,
  icon: Icon,
  tag,
  children,
  className,
}: {
  title: string;
  description?: React.ReactNode;
  icon?: LucideIcon;
  tag?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "mb-6 rounded border border-ux4g-neutral-200 border-l-4 border-l-ux4g-primary-700 bg-white px-5 py-4 sm:px-6 sm:py-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          {tag ? (
            <p className="text-xs font-bold uppercase tracking-wider text-ux4g-primary-500">
              {tag}
            </p>
          ) : null}

          <div className="flex items-center gap-3">
            {Icon ? (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-ux4g-primary-200 bg-ux4g-primary-50 text-ux4g-primary-700">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
            ) : null}
            <h1 className="font-display text-2xl font-bold tracking-tight text-ux4g-primary-700 sm:text-3xl">
              {title}
            </h1>
          </div>

          {description ? (
            <p className="max-w-3xl text-sm leading-relaxed text-ux4g-neutral-600">{description}</p>
          ) : null}
        </div>
        {children ? <div className="flex flex-wrap items-center gap-2">{children}</div> : null}
      </div>
    </section>
  );
}
