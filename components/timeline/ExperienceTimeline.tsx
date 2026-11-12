"use client";

import { TimelineEntry } from "@/lib/types";
import { TimelineNode } from "./TimelineNode";

export interface ExperienceTimelineProps {
  entries: TimelineEntry[];
}

export function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  return (
    <section id="experience" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Tactical Section Header */}
      <div className="flex flex-col gap-2 mb-10">
        <div className="flex items-center gap-2 font-mono text-xs text-red-400">
          <span className="font-bold">05 // MISSION LOG</span>
          <span className="text-white/20">|</span>
          <span className="text-muted-foreground uppercase">CHRONOLOGICAL OPERATIONAL ARCHIVE</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-game font-bold tracking-tight text-foreground flex items-center gap-3">
          <span>SERVICE RECORD &amp; MILESTONES</span>
          <span className="text-xs font-mono font-normal px-2.5 py-0.5 rounded-sm bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            CHRONO SYNC: ACTIVE
          </span>
        </h2>
        <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
          Operational chronicle spanning client software deployments, enterprise training, academic engineering degrees, and career milestones.
        </p>
      </div>

      <div className="relative border-l-2 border-red-500/30 ml-3.5 sm:ml-5 flex flex-col gap-8 pt-2 pb-2">
        {entries.map((entry, idx) => (
          <TimelineNode key={entry.id} entry={entry} index={idx + 1} />
        ))}
      </div>
    </section>
  );
}
