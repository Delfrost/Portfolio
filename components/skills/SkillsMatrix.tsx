"use client";

import React from "react";
import { SkillCategory } from "@/lib/types";
import { SkillChip } from "./SkillChip";
import { Code2, Gamepad2, Database, Layers } from "lucide-react";

export interface SkillsMatrixProps {
  categories: SkillCategory[];
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2: Code2,
  Gamepad2: Gamepad2,
  Database: Database,
};

export function SkillsMatrix({ categories }: SkillsMatrixProps) {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <div className="space-y-3 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent-primary)] uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Technical Proficiency</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)]">
          Skills & Core Competencies
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
          Categorized domain expertise across web applications, game engines, and data analytics infrastructure.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {categories.map((cat) => {
          const IconComponent = iconMap[cat.icon] || Code2;
          const accentColorVar =
            cat.accent === "game"
              ? "var(--accent-game)"
              : cat.accent === "data"
              ? "var(--accent-data)"
              : "var(--accent-web)";

          return (
            <div
              key={cat.category}
              className="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    className="p-2.5 rounded-xl bg-[var(--bg-elevated)]"
                    style={{ color: accentColorVar }}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-[var(--text-primary)]">
                    {cat.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {cat.skills.map((skill) => (
                    <SkillChip key={skill} name={skill} accent={cat.accent} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
