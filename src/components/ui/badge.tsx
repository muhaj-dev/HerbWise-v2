import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-surface-lighter text-dark-300 border border-surface-border":
            variant === "default",
          "bg-primary/10 text-primary border border-primary/20":
            variant === "success",
          "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20":
            variant === "warning",
          "bg-red-500/10 text-red-400 border border-red-500/20":
            variant === "danger",
          "bg-blue-500/10 text-blue-400 border border-blue-500/20":
            variant === "info",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
