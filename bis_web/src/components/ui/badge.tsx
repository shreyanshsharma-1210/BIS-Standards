import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded border px-2 py-0.5 text-xs font-semibold transition-colors focus:outline-none",
  {
    variants: {
      variant: {
        default: "border-transparent bg-ux4g-primary-700 text-white",
        soft: "border-ux4g-primary-200 bg-ux4g-primary-50 px-2.5 text-ux4g-primary-700 font-medium",
        secondary: "border-transparent bg-ux4g-primary-500 text-white",
        destructive: "border-ux4g-red-300 bg-ux4g-red-50 text-ux4g-red-700",
        outline: "border-ux4g-neutral-300 bg-white text-ux4g-neutral-800",
        muted: "border-ux4g-neutral-300 bg-ux4g-neutral-100 text-ux4g-neutral-700",
        success: "border-ux4g-green-300 bg-ux4g-green-50 text-ux4g-green-700",
        warning: "border-ux4g-orange-300 bg-ux4g-orange-50 text-ux4g-orange-800",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
