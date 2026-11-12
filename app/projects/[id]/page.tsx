import { notFound } from "next/navigation";
import Image from "next/image";
import projectsData from "@/Data/Projects.json";
import type { Project } from "@/lib/types";
import { ArrowLeft, ArrowUpRight, Gamepad2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

type ProjectPageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projectsData.map(project => ({ id: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projectsData.find(project => project.id === id);
  return project
    ? { title: `${project.title} — Anant Vijay`, description: project.shortDescription }
    : { title: "Project not found — Anant Vijay" };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = (projectsData as Project[]).find(project => project.id === id);
  if (!project) notFound();

  return (
    <div className="project-detail game-shell">
      <div className="game-environment" aria-hidden="true">
        <Image src="/images/developer-hideout.webp" alt="" fill sizes="100vw" className="environment-art" />
        <div className="environment-shade" />
      </div>
      <header className="game-topbar">
        <a href="/projects" className="game-brand"><ArrowLeft size={17} /> Back to workstation</a>
        <a href="/" className="game-brand"><Gamepad2 size={20} /><span>DELFROST</span></a>
      </header>
      <main className="project-detail-content">
        <div className="panel-topline"><span>PROJECT FILE / {project.id.toUpperCase()}</span><span>{project.status === "in-progress" ? "IN DEVELOPMENT" : project.status === "archived" ? "ARCHIVED" : "RELEASED"}</span></div>
        <p className="eyebrow">{project.category.join(" / ")}</p>
        <h1>{project.title}</h1>
        <p className="project-intro">{project.shortDescription}</p>
        {project.previewImage && <div className="project-detail-cover"><Image src={project.previewImage} alt={`${project.title} project preview`} fill priority sizes="(max-width: 1000px) 90vw, 1000px" className="object-cover object-top" /></div>}
        <div className="project-detail-description"><section><h2>Behind the build</h2><p>{project.longDescription ?? project.shortDescription}</p></section><section><h2>The toolkit</h2><div className="inventory-tags">{project.techStack.map(tech => <span key={tech}>{tech}</span>)}</div></section></div>
        <div className="project-detail-actions">
          {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="game-action"><GithubIcon className="w-4 h-4" /> View source <ArrowUpRight size={16} /></a>}
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="game-action">Launch project <ArrowUpRight size={16} /></a>}
          <a href="/projects" className="text-link"><ArrowLeft size={15} /> Back to projects</a>
        </div>
      </main>
      <footer className="game-bottom-bar"><span>ANANT VIJAY / GAME DEVELOPER & SOFTWARE ENGINEER</span><span>BEHIND THE PLAY.</span></footer>
    </div>
  );
}
