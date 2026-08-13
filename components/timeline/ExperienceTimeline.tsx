"use client";

import React from "react";
import { TimelineEntry } from "@/lib/types";
import { TimelineNode } from "./TimelineNode";
import { History } from "lucide-react";

export interface ExperienceTimelineProps {
  entries: TimelineEntry[];
}

export function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      <div className="space-y-3 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent-primary)] uppercase tracking-wider">
          <History className="w-4 h-4" />
          <span>Milestones & Education</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)]">
          Experience & Timeline
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
          Chronological path spanning computer science degree, industry training, client ERP systems, and upcoming role.
        </p>
      </div>

      <div className="relative border-l-2 border-[var(--border-subtle)] ml-4 md:ml-4 space-y-8 pl-4 md:pl-0">
        {entries.map((entry, index) => (
          <TimelineNode key={entry.id} entry={entry} index={index} />
        ))}
      </div>
    </section>
  );
}
