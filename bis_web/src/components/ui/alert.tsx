import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-md border border-l-4 p-4 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:h-4 [&>svg]:w-4 [&>svg~*]:pl-7",
  {
    variants: {
      variant: {
        default:
          "border-ux4g-neutral-200 border-l-ux4g-primary-600 bg-white text-ux4g-neutral-900",
        destructive:
          "border-ux4g-red-300 border-l-ux4g-red-600 bg-ux4g-red-50 text-ux4g-red-900 [&>svg]:text-ux4g-red-700",
        warning:
          "border-ux4g-orange-300 border-l-ux4g-orange-600 bg-ux4g-orange-50 text-ux4g-orange-900 [&>svg]:text-ux4g-orange-800",
        success:
          "border-ux4g-green-300 border-l-ux4g-green-600 bg-ux4g-green-50 text-ux4g-green-800 [&>svg]:text-ux4g-green-700",
        info:
          "border-ux4g-blue-200 border-l-ux4g-blue-700 bg-ux4g-blue-50 text-ux4g-blue-900 [&>svg]:text-ux4g-blue-700",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div ref={ref} role="alert" className={cn(alertVariants({ variant }), className)} {...props} />
));
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5 ref={ref} className={cn("mb-1 font-semibold leading-snug tracking-tight", className)} {...props} />
));
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("text-sm [&_p]:leading-relaxed", className)} {...props} />
));
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription };
