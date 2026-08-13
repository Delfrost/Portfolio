import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import projectsData from "@/Data/Projects.json";
import { Project } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { getCategoryAccent, getAccentColorVar } from "@/lib/utils";
import { ArrowLeft, ExternalLink, Clock } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const projects = projectsData as Project[];
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params;
  const projects = projectsData as Project[];
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Anant Vijay`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const projects = projectsData as Project[];
  const project = projects.find((p) => p.id === id) as Project | undefined;

  if (!project) notFound();

  const accent = getCategoryAccent(project.category);
  const accentColorVar = getAccentColorVar(accent);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Top bar */}
      <div className="sticky top-0 z-30 bg-[var(--bg-secondary)]/80 backdrop-blur-md border-b border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
          <div className="h-4 w-[1px] bg-[var(--border-subtle)]" />
          <span className="text-sm font-mono text-[var(--text-secondary)] truncate">{project.title}</span>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* Hero image */}
        {project.previewImage && (
          <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-[var(--border-subtle)] shadow-xl">
            <div
              className="absolute top-0 left-0 right-0 h-1"
              style={{ backgroundColor: accentColorVar }}
            />
            <Image
              src={project.previewImage}
              alt={`${project.title} preview`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/40 to-transparent" />
          </div>
        )}

        {/* Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {project.category.map((cat) => (
              <Badge key={cat} variant={accent} className="text-xs font-mono">
                {cat}
              </Badge>
            ))}
            <Badge variant="neutral" className="text-xs font-mono capitalize">
              <Clock className="w-3 h-3" />
              {project.status}
            </Badge>
          </div>

          <h1 className="text-4xl sm:text-5xl font-display font-bold text-[var(--text-primary)]">
            {project.title}
          </h1>

          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            {project.longDescription || project.shortDescription}
          </p>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-sm font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-secondary)] transition-colors"
                aria-label={`View GitHub repository for ${project.title}`}
              >
                <GithubIcon className="w-4 h-4" />
                <span>View Source</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono font-medium text-white transition-all shadow-md"
                style={{ backgroundColor: accentColorVar }}
                aria-label={`View live demo for ${project.title}`}
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 space-y-4">
          <h2 className="text-sm font-mono font-bold uppercase tracking-widest text-[var(--text-secondary)]">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-sm font-mono text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* MDX placeholder */}
        <div className="rounded-2xl bg-[var(--bg-secondary)] border border-dashed border-[var(--border-subtle)] p-8 text-center space-y-2">
          <p className="text-sm font-mono text-[var(--text-secondary)]">
            // Detailed case study write-up coming soon
          </p>
          <p className="text-xs text-[var(--text-secondary)]/60 font-mono">
            MDX content will be rendered here once available.
          </p>
        </div>
      </main>
    </div>
  );
}
