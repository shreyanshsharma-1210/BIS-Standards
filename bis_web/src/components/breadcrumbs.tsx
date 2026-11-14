import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-ux4g-neutral-600"
    >
      <Link
        href="/"
        className="inline-flex items-center gap-1 font-medium text-ux4g-neutral-700 transition-colors hover:text-ux4g-primary-600 hover:underline"
      >
        <Home className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Overview</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-ux4g-neutral-400" aria-hidden="true" />
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="font-medium text-ux4g-neutral-700 transition-colors hover:text-ux4g-primary-600 hover:underline"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className="font-semibold text-ux4g-neutral-900"
                aria-current={isLast ? "page" : undefined}
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
