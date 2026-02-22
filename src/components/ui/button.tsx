import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed",
          {
            "bg-primary text-black hover:bg-primary-400 shadow-lg shadow-primary/20":
              variant === "primary",
            "bg-surface-lighter text-foreground hover:bg-surface-border border border-surface-border":
              variant === "secondary",
            "text-muted hover:text-foreground hover:bg-surface-light":
              variant === "ghost",
            "border border-surface-border text-foreground hover:bg-surface-light hover:border-muted":
              variant === "outline",
            "bg-red-600/20 text-red-500 hover:bg-red-600/30 border border-red-600/30":
              variant === "danger",
          },
          {
            "px-3 py-1.5 text-xs": size === "sm",
            "px-4 py-2.5 text-sm": size === "md",
            "px-6 py-3 text-base": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, type ButtonProps };
