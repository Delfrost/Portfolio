"use client";

import React, { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/hero/Hero";
import { FilterBar } from "@/components/projects/FilterBar";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { SkillsMatrix } from "@/components/skills/SkillsMatrix";
import { ExperienceTimeline } from "@/components/timeline/ExperienceTimeline";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { useCommandPalette } from "@/lib/useCommandPalette";

import projectsData from "@/Data/Projects.json";
import skillsData from "@/Data/Skills.json";
import timelineData from "@/Data/Timeline.json";
import { Project, SkillCategory, TimelineEntry } from "@/lib/types";
import { getAllTags, filterProjects } from "@/lib/filters";
import { Layers } from "lucide-react";

function PortfolioContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { isOpen: isPaletteOpen, open: openPalette, close: closePalette } = useCommandPalette();

  const projects = projectsData as Project[];
  const skills = skillsData as SkillCategory[];
  const timeline = timelineData as TimelineEntry[];
  const availableTags = getAllTags(projects);

  // Read active filters from URL query param ?tags=Tag1,Tag2
  const tagsParam = searchParams.get("tags");
  const activeFilters = tagsParam ? tagsParam.split(",").filter(Boolean) : [];

  const handleToggleFilter = (tag: string) => {
    let nextFilters: string[];
    if (tag.toLowerCase() === "all") {
      nextFilters = [];
    } else {
      const isCurrentlyActive = activeFilters.some(
        (f) => f.toLowerCase() === tag.toLowerCase()
      );
      nextFilters = isCurrentlyActive
        ? activeFilters.filter((f) => f.toLowerCase() !== tag.toLowerCase())
        : [...activeFilters, tag];
    }
    const params = new URLSearchParams(searchParams.toString());
    if (nextFilters.length > 0) {
      params.set("tags", nextFilters.join(","));
    } else {
      params.delete("tags");
    }
    const newQuery = params.toString();
    const newPath = newQuery ? `?${newQuery}` : window.location.pathname;
    router.push(`${newPath}#projects`, { scroll: false });
  };

  const handleClearFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("tags");
    const newQuery = params.toString();
    const newPath = newQuery ? `?${newQuery}` : window.location.pathname;
    router.push(`${newPath}#projects`, { scroll: false });
  };

  const filtered = filterProjects(projects, activeFilters);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenPalette={openPalette} />
      <CommandPalette isOpen={isPaletteOpen} onClose={closePalette} projects={projects} />

      <main className="flex-grow">
        <Hero />

        {/* Projects Gallery Section */}
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
          <div className="space-y-3 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent-primary)] uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Unified Work Gallery</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)]">
              Featured Projects
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
              One unified grid spanning game development, enterprise systems, and data analytics pipelines.
            </p>
          </div>

          <FilterBar
            activeFilters={activeFilters}
            onToggleFilter={handleToggleFilter}
            onClearFilters={handleClearFilters}
            availableTags={availableTags}
            resultCount={filtered.length}
          />

          <ProjectGrid
            projects={projects}
            activeFilters={activeFilters}
            onResetFilters={handleClearFilters}
          />
        </section>

        <SkillsMatrix categories={skills} />
        <ExperienceTimeline entries={timeline} />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg-primary)]" />}>
      <PortfolioContent />
    </Suspense>
  );
}
