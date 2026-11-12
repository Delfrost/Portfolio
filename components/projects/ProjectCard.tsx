"use client";

import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/types";
import { GithubIcon } from "@/components/ui/Icons";
import { ArrowUpRight, ExternalLink, Play, Crosshair } from "lucide-react";
import { soundFx } from "@/lib/sound";

export interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 1 }: ProjectCardProps) {
  const imageUrl = project.previewImage || "/images/placeholder.jpg";
  const primaryCategory = project.category[0] || "Engineering";
  const missionCode = `OP-0${index}`;

  return (
    <article
      onMouseEnter={() => soundFx.playHover()}
      className="group h-full flex flex-col rounded-sm border border-white/10 bg-[#0e1118] overflow-hidden transition-all duration-200 hover:border-red-500/50 hover:shadow-[0_0_25px_rgba(239,68,68,0.15)] hud-box"
    >
      {/* Top Mission Telemetry Bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-black/40 font-mono text-[10px] text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 group-hover:animate-ping" />
          <span className="font-bold text-foreground tracking-wider">{missionCode}</span>
          <span className="text-white/20">|</span>
          <span className="text-amber-400 font-semibold">{project.featured ? "PRIORITY: ALPHA" : "CLASS: CORE"}</span>
        </div>
        <span className="uppercase text-muted-foreground/80 tracking-widest text-[9px]">
          [STATUS: DEPLOYED]
        </span>
      </div>

      {/* Surveillance CRT Preview Image Window */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black border-b border-white/10">
        <Image
          src={imageUrl}
          alt={`${project.title} Mission Screen`}
          fill
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Subtle inner CRT scanline overlay on preview */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1118] via-transparent to-transparent pointer-events-none" />

        {/* Tactical Crosshair / Corner indicator */}
        <div className="absolute top-2.5 right-2.5 z-10 opacity-70 group-hover:opacity-100 transition-opacity">
          <Crosshair className="w-4 h-4 text-red-400/80" />
        </div>

        {/* Category tag */}
        <div className="absolute top-2.5 left-2.5 z-10">
          <span className="px-2 py-0.5 rounded-xs text-[10px] font-mono font-bold tracking-wider bg-black/80 backdrop-blur-md border border-white/15 text-white uppercase">
            {primaryCategory}
          </span>
        </div>
      </div>

      {/* Card Content & Mission Briefing */}
      <div className="flex flex-col flex-grow p-5 justify-between">
        <div>
          <Link
            href={`/projects/${project.id}`}
            onClick={() => soundFx.playConfirm()}
            className="group/title block mb-2"
          >
            <h3 className="font-game font-bold text-base sm:text-lg text-foreground tracking-wide flex items-center justify-between group-hover/title:text-red-400 transition-colors">
              <span className="flex items-center gap-1.5">
                <span className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity font-mono text-xs">
                  ▶
                </span>
                <span>{project.title}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover/title:text-red-400 transition-colors" />
            </h3>
          </Link>
          <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
            {project.shortDescription}
          </p>
        </div>

        <div>
          {/* Tech stack arsenal */}
          <div className="flex flex-wrap items-center gap-1.5 mb-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-xs bg-white/5 text-muted-foreground font-mono text-[10px] border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action links */}
          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            <div className="flex items-center gap-2">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.playConfirm()}
                  className="p-1.5 rounded-xs text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors border border-transparent hover:border-white/10"
                  aria-label={`Source code for ${project.title}`}
                  title="Source Code"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.playConfirm()}
                  className="p-1.5 rounded-xs text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors border border-transparent hover:border-white/10"
                  aria-label={`Live demo for ${project.title}`}
                  title="Live Demo"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <Link
              href={`/projects/${project.id}`}
              onClick={() => soundFx.playConfirm()}
              className="font-game font-semibold text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors uppercase tracking-wider"
            >
              <span>DEBRIEF</span>
              <Play className="w-2.5 h-2.5 fill-current" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
