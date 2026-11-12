"use client";

import { Crosshair } from "lucide-react";
import { soundFx } from "@/lib/sound";

interface EmptyStateProps {
  onReset: () => void;
}

export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-white/15 rounded-sm p-8 bg-[#0e1118]/60 hud-box">
      <div className="w-10 h-10 rounded-sm bg-red-950/30 border border-red-500/30 flex items-center justify-center text-red-400 mb-3">
        <Crosshair className="w-5 h-5 animate-spin" style={{ animationDuration: "12s" }} />
      </div>
      <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-4">
        NO MISSION DOSSIERS FOUND FOR SELECTED CRITERIA.
      </p>
      <button
        onClick={() => {
          soundFx.playCancel();
          onReset();
        }}
        onMouseEnter={() => soundFx.playHover()}
        className="text-xs font-game font-bold tracking-wider uppercase px-4 py-2 rounded-xs bg-red-600 hover:bg-red-500 text-white transition-colors cursor-pointer shadow-[0_0_12px_rgba(239,68,68,0.3)]"
      >
        [RESET FILTER PARAMS]
      </button>
    </div>
  );
}
