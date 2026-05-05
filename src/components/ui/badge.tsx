import * as React from "react";
import { cn } from "@/lib/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline";
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(({ className, variant = "default", ...props }, ref) => (
  <span
    ref={ref}
    className={cn(
      "inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
      variant === "outline" ? "border-white/10 bg-transparent" : "border-transparent",
      className
    )}
    {...props}
  />
));

Badge.displayName = "Badge";
