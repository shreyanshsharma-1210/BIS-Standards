"use client";

import { AlertTriangle, CheckCircle2, Loader2, XCircle } from "lucide-react";
import * as React from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { health, type Health, type ServiceStatus } from "@/lib/api";
import { cn } from "@/lib/utils";

const STYLES: Record<ServiceStatus, { dot: string; icon: React.ElementType; label: string }> = {
  ok: { dot: "bg-ux4g-green-600", icon: CheckCircle2, label: "System Online" },
  degraded: { dot: "bg-ux4g-orange-600", icon: AlertTriangle, label: "Degraded Mode" },
  unavailable: { dot: "bg-ux4g-red-600", icon: XCircle, label: "API Unavailable" },
};

export function ApiStatus() {
  const [state, setState] = React.useState<Health | null>(null);
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    let alive = true;
    health()
      .then((data) => {
        if (alive) setState(data);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  if (!state && !failed) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-ux4g-neutral-200 bg-ux4g-neutral-50 px-3 py-1 text-xs font-medium text-ux4g-neutral-600">
        <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
        Checking Service
      </span>
    );
  }

  const status: ServiceStatus = failed ? "unavailable" : state!.status;
  const style = STYLES[status];
  const Icon = style.icon;

  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            tabIndex={0}
            className={cn(
              "inline-flex cursor-default items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold",
              status === "ok" && "border-ux4g-green-300 bg-ux4g-green-50 text-ux4g-green-800",
              status === "degraded" && "border-ux4g-orange-300 bg-ux4g-orange-50 text-ux4g-orange-900",
              status === "unavailable" && "border-ux4g-red-300 bg-ux4g-red-50 text-ux4g-red-900",
            )}
          >
            <span className={cn("h-2 w-2 rounded-full", style.dot)} aria-hidden="true" />
            {style.label}
          </span>
        </TooltipTrigger>
        <TooltipContent className="max-w-sm">
          {failed ? (
            <span>
              Could not reach the backend API. Start it with{" "}
              <code className="font-mono">uvicorn bis_api.main:app --port 8000</code>.
            </span>
          ) : (
            <div className="space-y-1 text-xs">
              <p className="font-semibold">
                <Icon className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                {state!.corpus.knowledge_base_standards ?? state!.corpus.standards} standards ·{" "}
                {state!.corpus.chunks} active chunks
              </p>
              <p>
                {state!.retrieval.dense_enabled
                  ? `Dense vector retrieval active (${state!.retrieval.vectors} vectors)`
                  : "BM25 + TF-IDF lexical retrieval active"}
              </p>
              <p>
                Generator: {state!.llm.is_llm ? state!.llm.provider : "extractive (no LLM configured)"}
              </p>
              {state!.issues.length > 0 && (
                <ul className="list-disc pl-4">
                  {state!.issues.slice(0, 3).map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
