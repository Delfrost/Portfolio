"use client";

import React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Project } from "@/lib/types";
import { filterProjects } from "@/lib/filters";
import { ProjectCard } from "./ProjectCard";
import { EmptyState } from "./EmptyState";
import { fadeInVariants, reducedMotionVariants } from "@/lib/motion";
import { useIsMounted } from "@/lib/useIsMounted";

export interface ProjectGridProps {
  projects: Project[];
  activeFilters: string[];
  onResetFilters: () => void;
}

export function ProjectGrid({
  projects,
  activeFilters,
  onResetFilters,
}: ProjectGridProps) {
  const shouldReduceMotion = useReducedMotion();
  const isMounted = useIsMounted();
  const filteredProjects = filterProjects(projects, activeFilters);

  if (filteredProjects.length === 0) {
    return <EmptyState onReset={onResetFilters} />;
  }

  const variants = shouldReduceMotion ? reducedMotionVariants : fadeInVariants;

  // Before client mount, render static cards without animation to avoid hydration mismatch
  if (!isMounted) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filteredProjects.map((project) => (
          <div key={project.id}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      <AnimatePresence mode="popLayout" initial={false}>
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            layout={!shouldReduceMotion}
            variants={variants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
