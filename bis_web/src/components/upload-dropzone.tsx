"use client";

import { FileText, Loader2, UploadCloud, X } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MAX_BYTES = 10 * 1024 * 1024;

function humanSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} bytes`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} kB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function UploadDropzone({
  onFile,
  busy = false,
  file,
  onClear,
}: {
  onFile: (file: File) => void;
  busy?: boolean;
  file: File | null;
  onClear: () => void;
}) {
  const [dragging, setDragging] = React.useState(false);
  const [localError, setLocalError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  function accept(candidate: File) {
    setLocalError(null);
    const validExtensions = [".pdf", ".docx", ".txt"];
    const validMimes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];
    const hasValidExt = validExtensions.some((ext) => candidate.name.toLowerCase().endsWith(ext));
    const hasValidMime = !candidate.type || validMimes.includes(candidate.type);

    if (!hasValidExt && !hasValidMime) {
      setLocalError(
        `${candidate.name} is not a supported document. Upload a PDF, DOCX, or TXT tender specification.`,
      );
      return;
    }
    if (candidate.size === 0) {
      setLocalError(`${candidate.name} is empty (0 bytes). Select a valid specification file.`);
      return;
    }
    if (candidate.size > MAX_BYTES) {
      setLocalError(
        `${candidate.name} is ${humanSize(candidate.size)}; the limit is 10.0 MB. Split it, or paste the text directly.`,
      );
      return;
    }
    onFile(candidate);
  }

  if (file) {
    return (
      <div className="flex items-center gap-3 rounded-md border border-ux4g-neutral-300 bg-ux4g-neutral-50 p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-ux4g-primary-200 bg-ux4g-primary-50 text-ux4g-primary-600">
          <FileText className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ux4g-neutral-900">{file.name}</p>
          <p className="text-xs text-ux4g-neutral-600">
            {humanSize(file.size)} · {busy ? "Extracting & analysing…" : "Processed"}
          </p>
        </div>
        {busy ? (
          <Loader2 className="h-4 w-4 animate-spin text-ux4g-primary-600" aria-hidden="true" />
        ) : (
          <Button variant="outline" size="sm" onClick={onClear} aria-label="Remove file">
            <X className="h-4 w-4" />
            Clear
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          const dropped = event.dataTransfer.files?.[0];
          if (dropped) accept(dropped);
        }}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="Upload a PDF, DOCX, or TXT tender document"
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-6 py-10 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ux4g-primary-600",
          dragging
            ? "border-ux4g-primary-600 bg-ux4g-primary-50"
            : "border-ux4g-neutral-300 bg-ux4g-neutral-50 hover:border-ux4g-primary-600 hover:bg-ux4g-primary-50/40",
        )}
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-md border border-ux4g-primary-200 bg-white text-ux4g-primary-600">
          <UploadCloud className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-ux4g-neutral-900">
            Select or drop a tender / specification document
          </p>
          <p className="text-xs text-ux4g-neutral-600">
            Supported formats: PDF (with selectable text layer), Word (.docx), or Plain Text (.txt) · Maximum 10 MB
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          aria-label="Select tender or specification document file"
          accept="application/pdf,.pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,.docx,text/plain,.txt"
          className="hidden"
          onChange={(event) => {
            const selected = event.target.files?.[0];
            if (selected) accept(selected);
            event.target.value = "";
          }}
        />
      </div>

      {localError ? (
        <p
          className="rounded-md border border-ux4g-red-300 bg-ux4g-red-50 px-3 py-2 text-xs font-medium text-ux4g-red-900"
          role="alert"
        >
          {localError}
        </p>
      ) : null}
    </div>
  );
}
