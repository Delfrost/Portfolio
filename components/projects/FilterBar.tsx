"use client";

import { cn } from "@/lib/utils";
import { soundFx } from "@/lib/sound";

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
  const allTabs = ["All", ...availableTags];
  const isAllActive = activeFilters.length === 0;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10 font-game">
      {/* Tactical Mission Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
        {allTabs.map((tag) => {
          const isAll = tag === "All";
          const isActive = isAll
            ? isAllActive
            : activeFilters.some((f) => f.toLowerCase() === tag.toLowerCase());

          return (
            <button
              key={tag}
              onMouseEnter={() => soundFx.playHover()}
              onClick={() => {
                soundFx.playConfirm();
                if (isAll) {
                  onClearFilters();
                } else {
                  onToggleFilter(tag);
                }
              }}
              className={cn(
                "px-3 py-1.5 rounded-xs text-xs font-bold tracking-wider uppercase transition-all duration-150 shrink-0 select-none cursor-pointer flex items-center gap-1.5 border",
                isActive
                  ? "bg-red-600 text-white border-red-500 shadow-[0_0_12px_rgba(239,68,68,0.3)]"
                  : "bg-[#0e1118] border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20 hover:bg-white/5"
              )}
            >
              {isActive && <span className="text-[10px] text-white">▶</span>}
              <span>{isAll ? "ALL MISSIONS" : tag}</span>
            </button>
          );
        })}
      </div>

      {/* Result Count Readout */}
      <div className="flex items-center gap-2 self-end sm:self-center shrink-0 font-mono text-xs text-muted-foreground">
        <span className="text-[11px]">
          [DOSSIERS: <strong className="text-foreground">{resultCount}</strong>]
        </span>
        {!isAllActive && (
          <button
            onMouseEnter={() => soundFx.playHover()}
            onClick={() => {
              soundFx.playCancel();
              onClearFilters();
            }}
            className="text-xs text-red-400 hover:text-red-300 underline ml-2 cursor-pointer uppercase"
          >
            RESET
          </button>
        )}
      </div>
    </div>
  );
}
