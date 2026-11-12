"use client";

import { Project } from "@/lib/types";
import { filterProjects } from "@/lib/filters";
import { ProjectCard } from "./ProjectCard";
import { EmptyState } from "./EmptyState";

export interface ProjectGridProps {
  projects: Project[];
  activeFilters: string[];
  onResetFilters: () => void;
}

export function ProjectGrid({ projects, activeFilters, onResetFilters }: ProjectGridProps) {
  const filteredProjects = filterProjects(projects, activeFilters);

  if (filteredProjects.length === 0) {
    return <EmptyState onReset={onResetFilters} />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredProjects.map((project, idx) => (
        <ProjectCard key={project.id} project={project} index={idx + 1} />
      ))}
    </div>
  );
}
