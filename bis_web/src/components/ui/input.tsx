import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        "flex h-9 w-full rounded-md border border-ux4g-neutral-300 bg-white px-3 py-1 text-sm text-ux4g-neutral-900 transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-ux4g-neutral-500 hover:border-ux4g-neutral-400 focus-visible:border-ux4g-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ux4g-primary-600/25 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export { Input };
