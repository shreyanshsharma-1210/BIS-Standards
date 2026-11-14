import * as React from "react";

import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => (
    <textarea
      className={cn(
        "flex min-h-[84px] w-full rounded-md border border-ux4g-neutral-300 bg-white px-3 py-2 text-sm text-ux4g-neutral-900 transition-colors placeholder:text-ux4g-neutral-500 hover:border-ux4g-neutral-400 focus-visible:border-ux4g-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ux4g-primary-600/25 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

export { Textarea };
