"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Project } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { getCategoryAccent, getAccentColorVar } from "@/lib/utils";
import { ExternalLink, Play, Sparkles, FolderGit2, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const accent = getCategoryAccent(project.category);
  const accentColorVar = getAccentColorVar(accent);

  return (
    <article
      className="group relative flex flex-col justify-between rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
      style={{ "--card-accent": accentColorVar } as React.CSSProperties}
    >
      {/* Top Category Accent Line */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] z-10"
        style={{ backgroundColor: accentColorVar }}
      />

      {/* Preview Image */}
      {project.previewImage && (
        <div className="relative w-full h-44 overflow-hidden bg-[var(--bg-elevated)]">
          <Image
            src={project.previewImage}
            alt={`${project.title} preview`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)] via-transparent to-transparent opacity-60" />
        </div>
      )}

      <div className="p-6 space-y-4 flex flex-col flex-1">
        {/* Category & Featured Row */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: accentColorVar }} />
            <span className="text-xs font-mono text-[var(--text-secondary)] uppercase tracking-wider truncate max-w-[200px]">
              {project.category.join(" • ")}
            </span>
          </div>
          {project.featured && (
            <Badge variant="primary" className="text-[10px] shrink-0">
              <Sparkles className="w-3 h-3" /> Featured
            </Badge>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-display font-semibold text-[var(--text-primary)] group-hover:text-[var(--card-accent)] transition-colors">
          {project.title}
        </h3>

        {/* Short Description */}
        <p className="text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed flex-1">
          {project.shortDescription}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="neutral" className="text-[11px]">
              {tech}
            </Badge>
          ))}
        </div>

        {/* Action Footer */}
        <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
          {/* Left: repo link */}
          <div>
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                aria-label={`View GitHub repository for ${project.title}`}
              >
                <GithubIcon className="w-4 h-4" />
                <span>Code</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)]/40 cursor-not-allowed">
                <FolderGit2 className="w-4 h-4" />
                <span>Private</span>
              </span>
            )}
          </div>

          {/* Right: live demo or featured link */}
          <div className="flex items-center gap-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-white transition-all shadow-sm"
                style={{ backgroundColor: accentColorVar }}
                aria-label={`View live demo for ${project.title}`}
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : project.previewVideo && !project.previewImage ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                <Play className="w-3.5 h-3.5 text-[var(--accent-game)]" />
                <span>Preview</span>
              </span>
            ) : null}

            {project.featured && (
              <Link
                href={`/projects/${project.id}`}
                className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                aria-label={`View case study for ${project.title}`}
              >
                <span>Details</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
