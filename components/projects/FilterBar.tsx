"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { X, Filter } from "lucide-react";

export interface FilterBarProps {
  activeFilters: string[];
  onToggleFilter: (tag: string) => void;
  onClearFilters: () => void;
  availableTags: string[];
  resultCount: number;
}

export function FilterBar({
  activeFilters,
  onToggleFilter,
  onClearFilters,
  availableTags,
  resultCount,
}: FilterBarProps) {
  const hasActiveFilters =
    activeFilters.length > 0 && !activeFilters.some((f) => f.toLowerCase() === "all");

  const tags = ["All", ...availableTags];

  return (
    <div className="w-full space-y-4 mb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm font-mono text-[var(--text-secondary)]">
          <Filter className="w-4 h-4 text-[var(--accent-primary)]" />
          <span>Filter by Domain</span>
          <span className="px-2 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs">
            {resultCount} {resultCount === 1 ? "project" : "projects"}
          </span>
        </div>

        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            type="button"
            className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent-danger)] transition-colors focus-visible:outline-none"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear filters ({activeFilters.length})</span>
          </button>
        )}
      </div>

      {/* Scrollable Pills Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none sm:flex-wrap">
        {tags.map((tag) => {
          const isAll = tag === "All";
          const isActive = isAll
            ? !hasActiveFilters
            : activeFilters.some((f) => f.toLowerCase() === tag.toLowerCase());

          // Category accent color mapping
          let activeStyles = "bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]";
          if (tag.includes("Game")) {
            activeStyles = "bg-[var(--accent-game)] text-white border-[var(--accent-game)]";
          } else if (tag.includes("Data") || tag.includes("Infrastructure") || tag.includes("Machine")) {
            activeStyles = "bg-[var(--accent-data)] text-white border-[var(--accent-data)]";
          } else if (tag.includes("Enterprise") || tag.includes("Freelance") || tag.includes("Web")) {
            activeStyles = "bg-[var(--accent-web)] text-white border-[var(--accent-web)]";
          }

          return (
            <button
              key={tag}
              onClick={() => onToggleFilter(tag)}
              type="button"
              aria-pressed={isActive}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all whitespace-nowrap border focus-visible:outline-none",
                isActive
                  ? activeStyles
                  : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
}
