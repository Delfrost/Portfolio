"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TimelineEntry } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { useIsMounted } from "@/lib/useIsMounted";
import { GraduationCap, Briefcase, Award, ChevronDown, ChevronUp } from "lucide-react";

export interface TimelineNodeProps {
  entry: TimelineEntry;
  index: number;
}

export function TimelineNode({ entry, index }: TimelineNodeProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const shouldReduceMotion = useReducedMotion();
  const isMounted = useIsMounted();

  const getIcon = () => {
    switch (entry.type) {
      case "education":
        return <GraduationCap className="w-4 h-4 text-[var(--accent-primary)]" />;
      case "freelance":
        return <Briefcase className="w-4 h-4 text-[var(--accent-web)]" />;
      case "role":
        return <Briefcase className="w-4 h-4 text-[var(--accent-game)]" />;
      case "training":
      default:
        return <Award className="w-4 h-4 text-[var(--accent-data)]" />;
    }
  };

  const getBadgeVariant = (): "neutral" | "web" | "primary" | "data" | "game" => {
    switch (entry.status) {
      case "complete":
        return "neutral";
      case "in-progress":
        return "web";
      case "upcoming":
        return "primary";
      default:
        return "neutral";
    }
  };

  const content = (
    <div className="relative pl-8 md:pl-0 group">
      <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8">
        {/* Node indicator */}
        <div className="absolute left-0 top-1.5 md:relative md:left-auto md:top-auto flex items-center justify-center shrink-0">
          <div className="w-8 h-8 rounded-full bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] group-hover:border-[var(--accent-primary)] flex items-center justify-center transition-colors">
            {getIcon()}
          </div>
        </div>

        {/* Card content */}
        <div className="flex-1 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 space-y-3 shadow-sm hover:border-[var(--text-secondary)] transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-mono text-[var(--accent-primary)] font-medium">
                {entry.date}
              </span>
              <h3 className="text-lg font-display font-semibold text-[var(--text-primary)]">
                {entry.title}
              </h3>
              <p className="text-sm font-mono text-[var(--text-secondary)]">
                {entry.organization}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant={getBadgeVariant()} className="text-[10px] uppercase">
                {entry.status}
              </Badge>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                type="button"
                className="p-1 rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-none"
                aria-label={isExpanded ? "Collapse details" : "Expand details"}
              >
                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {isExpanded && (
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed pt-2 border-t border-[var(--border-subtle)]">
              {entry.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  // Render without animation until mounted to avoid SSR hydration mismatch
  if (!isMounted || shouldReduceMotion) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      {content}
    </motion.div>
  );
}
