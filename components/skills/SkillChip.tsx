import React from "react";
import { cn } from "@/lib/utils";

export interface SkillChipProps {
  name: string;
  accent: "web" | "game" | "data";
}

export function SkillChip({ name, accent }: SkillChipProps) {
  const accentStyles = {
    web: "hover:border-[var(--accent-web)] hover:text-[var(--accent-web)] focus-visible:ring-[var(--accent-web)]",
    game: "hover:border-[var(--accent-game)] hover:text-[var(--accent-game)] focus-visible:ring-[var(--accent-game)]",
    data: "hover:border-[var(--accent-data)] hover:text-[var(--accent-data)] focus-visible:ring-[var(--accent-data)]",
  };

  return (
    <div
      tabIndex={0}
      className={cn(
        "px-3.5 py-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-sm font-mono text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-default focus-visible:outline-none focus-visible:ring-2",
        accentStyles[accent]
      )}
    >
      {name}
    </div>
  );
}
