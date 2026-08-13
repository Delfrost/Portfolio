"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { FolderSearch, RotateCcw } from "lucide-react";

export interface EmptyStateProps {
  onReset: () => void;
}

export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="w-full py-16 px-4 rounded-2xl bg-[var(--bg-secondary)] border border-dashed border-[var(--border-subtle)] flex flex-col items-center justify-center text-center space-y-4">
      <div className="w-12 h-12 rounded-full bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--text-secondary)]">
        <FolderSearch className="w-6 h-6" />
      </div>

      <div className="max-w-md space-y-1">
        <h3 className="text-lg font-display font-semibold text-[var(--text-primary)]">
          No projects found
        </h3>
        <p className="text-sm text-[var(--text-secondary)]">
          No projects matched all your active filter criteria. Try selecting fewer tags or clearing your filters.
        </p>
      </div>

      <Button variant="secondary" size="sm" onClick={onReset} className="mt-2">
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Reset Filters</span>
      </Button>
    </div>
  );
}
