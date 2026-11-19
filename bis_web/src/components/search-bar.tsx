"use client";

import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EXAMPLES = [
  "ordinary portland cement 33 grade",
  "drinking water quality limits",
  "steel tubes for water supply",
  "LED street lighting luminaires",
];

export function SearchBar({
  size = "hero",
  initialValue = "",
  onSubmit,
  showExamples = false,
  busy = false,
}: {
  size?: "hero" | "inline";
  initialValue?: string;
  onSubmit: (query: string) => void;
  showExamples?: boolean;
  busy?: boolean;
}) {
  const [value, setValue] = React.useState(initialValue);
  const router = useRouter();

  React.useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  function submit(query: string) {
    const trimmed = query.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
  }

  const hero = size === "hero";

  return (
    <div className="w-full space-y-2.5">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit(value);
        }}
        role="search"
        className="relative flex w-full flex-col gap-2 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ux4g-neutral-500"
          />
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Search Indian Standards (IS) by number, product specification, or technical term"
            aria-label="Search Indian Standards"
            autoComplete="off"
            className={cn(
              "w-full rounded-md border border-ux4g-neutral-300 bg-white pr-9 text-ux4g-neutral-900 placeholder:text-ux4g-neutral-500 hover:border-ux4g-neutral-400 focus:border-ux4g-primary-600 focus:outline-none focus:ring-2 focus:ring-ux4g-primary-600/20",
              hero ? "h-12 pl-10 text-sm sm:text-base" : "h-10 pl-10 text-sm",
            )}
          />
          {value ? (
            <button
              type="button"
              onClick={() => setValue("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-ux4g-neutral-500 hover:bg-ux4g-neutral-100 hover:text-ux4g-neutral-900"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
        <Button
          type="submit"
          size={hero ? "lg" : "default"}
          disabled={busy}
          className={cn(
            "shrink-0 bg-ux4g-primary-600 text-white hover:bg-ux4g-primary-700",
            hero && "h-12 px-7 text-sm font-semibold",
          )}
        >
          {busy ? "Searching…" : "Search Standards"}
        </Button>
      </form>

      {showExamples ? (
        <div className="flex flex-wrap items-center gap-2 text-left">
          <span className="text-xs font-semibold text-ux4g-neutral-600">Sample queries:</span>
          {EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => {
                setValue(example);
                router.push(`/search?q=${encodeURIComponent(example)}`);
              }}
              className="rounded-md border border-ux4g-neutral-300 bg-ux4g-neutral-50 px-2.5 py-1 text-xs font-medium text-ux4g-neutral-700 transition-colors hover:border-ux4g-primary-600 hover:bg-ux4g-primary-50 hover:text-ux4g-primary-700"
            >
              {example}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
