"use client";

import { TimelineEntry } from "@/lib/types";
import { Briefcase, Building2, GraduationCap, Sparkles, Crosshair } from "lucide-react";
import { cn } from "@/lib/utils";
import { soundFx } from "@/lib/sound";

export interface TimelineNodeProps {
  entry: TimelineEntry;
  index: number;
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case "role":
      return Briefcase;
    case "freelance":
      return Building2;
    case "training":
      return Sparkles;
    case "education":
    default:
      return GraduationCap;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "complete":
      return {
        label: "MISSION COMPLETE",
        className: "bg-emerald-950/30 text-emerald-400 border-emerald-500/30",
        dot: "bg-emerald-500",
      };
    case "in-progress":
      return {
        label: "ACTIVE OPERATION",
        className: "bg-amber-950/30 text-amber-400 border-amber-500/30",
        dot: "bg-amber-500",
      };
    case "upcoming":
    default:
      return {
        label: "TARGET LOCKED // INCOMING",
        className: "bg-red-950/30 text-red-400 border-red-500/30",
        dot: "bg-red-500",
      };
  }
};

export function TimelineNode({ entry, index }: TimelineNodeProps) {
  const Icon = getTypeIcon(entry.type);
  const status = getStatusBadge(entry.status);
  const logCode = `LOG-0${index}`;

  return (
    <div
      onMouseEnter={() => soundFx.playHover()}
      className="relative pl-7 sm:pl-10 group"
    >
      {/* Tactical Timeline Node Marker */}
      <div className="absolute -left-3.5 top-2 w-7 h-7 rounded-sm bg-[#0e1118] border border-white/20 flex items-center justify-center text-muted-foreground group-hover:border-red-500 group-hover:text-red-400 transition-colors shadow-md z-10">
        <Icon className="w-3.5 h-3.5" />
      </div>

      <div className="hud-box p-5 sm:p-6 rounded-sm border border-white/10 bg-[#0e1118] hover:border-red-500/40 transition-all duration-200 shadow-lg">
        {/* Top Log Meta */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-3 border-b border-white/10 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            <span className="text-foreground font-bold">{logCode}</span>
            <span className="text-white/20">|</span>
            <span className="text-muted-foreground">{entry.date}</span>
          </div>
          <span
            className={cn(
              "text-[10px] font-bold px-2 py-0.5 rounded-xs border flex items-center gap-1.5",
              status.className
            )}
          >
            <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", status.dot)} />
            <span>{status.label}</span>
          </span>
        </div>

        {/* Title & Organization */}
        <h3 className="font-game font-bold text-base sm:text-lg text-foreground tracking-wide mb-1">
          {entry.title}
        </h3>
        <p className="font-mono text-xs font-semibold text-red-400 mb-3 tracking-wide">
          // {entry.organization}
        </p>

        {/* Description */}
        <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {entry.description}
        </p>
      </div>
    </div>
  );
}
