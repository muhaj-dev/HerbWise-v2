"use client";
// Client Component: needs interactivity for search input and state management

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { type InputHTMLAttributes } from "react";

interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {
  containerClassName?: string;
}

export function SearchBar({ containerClassName, className, ...props }: SearchBarProps) {
  return (
    <div className={cn("relative", containerClassName)}>
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
      <input
        type="text"
        className={cn(
          "w-full rounded-lg border border-surface-border bg-surface-light pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-colors",
          className
        )}
        {...props}
      />
    </div>
  );
}
