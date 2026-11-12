"use client";

import { useState } from "react";
import { Project } from "@/lib/types";
import { getAllTags } from "@/lib/filters";
import { FilterBar } from "@/components/projects/FilterBar";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const availableTags = getAllTags(projects);

  const handleToggleFilter = (tag: string) => {
    if (tag.toLowerCase() === "all") {
      setActiveFilters([]);
    } else {
      const isCurrentlyActive = activeFilters.some(
        (f) => f.toLowerCase() === tag.toLowerCase()
      );
      setActiveFilters(
        isCurrentlyActive
          ? activeFilters.filter((f) => f.toLowerCase() !== tag.toLowerCase())
          : [...activeFilters, tag]
      );
    }
  };

  const handleClearFilters = () => {
    setActiveFilters([]);
  };

  return (
    <section id="projects" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-8">
      {/* Tactical Section Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 font-mono text-xs text-red-400">
          <span className="font-bold">03 // MISSION SELECT</span>
          <span className="text-white/20">|</span>
          <span className="text-muted-foreground uppercase">CAMPAIGNS &amp; DEPLOYED SYSTEMS</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-game font-bold tracking-tight text-foreground flex items-center gap-3">
          <span>SELECTABLE MISSIONS</span>
          <span className="text-xs font-mono font-normal px-2.5 py-0.5 rounded-sm bg-amber-500/10 text-amber-400 border border-amber-500/30">
            {projects.length} OPERATIONS LOADED
          </span>
        </h2>
        <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
          Production ERP software, real-time log ingestion clusters, computer vision models, and custom game physics engines.
        </p>
      </div>

      <FilterBar
        activeFilters={activeFilters}
        onToggleFilter={handleToggleFilter}
        onClearFilters={handleClearFilters}
        availableTags={availableTags}
        resultCount={projects.length}
      />

      <ProjectGrid
        projects={projects}
        activeFilters={activeFilters}
        onResetFilters={handleClearFilters}
      />
    </section>
  );
}
