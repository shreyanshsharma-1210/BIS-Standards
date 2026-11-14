import { cn } from "@/lib/utils";

/**
 * Shared institutional empty state for clear UX4G operational clarity.
 */
export function EmptyState({
  icon: Icon,
  title,
  hint,
  action,
  className,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  hint?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-ux4g-neutral-300 bg-white px-6 py-12 text-center",
        className,
      )}
    >
      {Icon ? (
        <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-ux4g-primary-100 bg-ux4g-primary-50 text-ux4g-primary-600">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
      ) : null}
      <p className="font-display text-base font-bold text-ux4g-neutral-900">{title}</p>
      {hint ? <div className="max-w-lg text-sm text-ux4g-neutral-600">{hint}</div> : null}
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
