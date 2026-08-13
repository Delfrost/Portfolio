import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "web" | "game" | "data" | "primary" | "neutral";
  children: React.ReactNode;
}

export function Badge({ className, variant = "neutral", children, ...props }: BadgeProps) {
  const baseStyles =
    "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium transition-colors border";

  const variants = {
    web: "bg-[var(--accent-web)]/10 text-[var(--accent-web)] border-[var(--accent-web)]/30",
    game: "bg-[var(--accent-game)]/10 text-[var(--accent-game)] border-[var(--accent-game)]/30",
    data: "bg-[var(--accent-data)]/10 text-[var(--accent-data)] border-[var(--accent-data)]/30",
    primary: "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border-[var(--accent-primary)]/30",
    neutral: "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]",
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </span>
  );
}
