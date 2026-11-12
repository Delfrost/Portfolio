"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, FileCode2, Folder, FolderOpen, Gamepad2, HardDrive, Monitor, Search, X } from "lucide-react";
import { filterProjects } from "@/lib/filters";
import { soundFx } from "@/lib/sound";
import type { Project } from "@/lib/types";

const FOLDERS = [
  { value: "Game Development", label: "Games", icon: Gamepad2 },
  { value: "All", label: "All projects", icon: HardDrive },
  { value: "Enterprise", label: "Applications", icon: Folder },
  { value: "Data Analytics", label: "Data & ML", icon: FileCode2 },
];

export function ProjectDesktop({ projects }: { projects: Project[] }) {
  const [folder, setFolder] = useState("Game Development");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const visible = filterProjects(projects, [folder]).filter(project =>
    `${project.title} ${project.techStack.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()));
  const selected = visible.find(project => project.id === selectedId) ?? visible[0];
  const folderName = FOLDERS.find(item => item.value === folder)!.label;

  return <section className="crt-monitor" aria-label="Project workstation">
    <div className="monitor-label"><span>DELFROST COMPUTER SYSTEMS</span><span>PERSONAL WORKSTATION / 01</span></div>
    <div className="desktop-screen">
      <div className="desktop-menubar"><span><Monitor size={15} aria-hidden="true" /> DELFROST OS <b>Project explorer</b></span><span className="os-state"><i /> LOCAL ARCHIVE</span></div>
      <div className="desktop-workspace">
        <div className="desktop-wallpaper" aria-hidden="true"><span>df.</span><small>GOOD IDEAS START SOMEWHERE.</small></div>
        <div className="explorer-window">
          <div className="explorer-titlebar"><span><FolderOpen size={15} aria-hidden="true" /> Projects — File explorer</span><Link href="/" aria-label="Close project explorer and return to hideout"><X size={17} /></Link></div>
          <div className="explorer-address"><span><HardDrive size={14} aria-hidden="true" /> WORKSPACE <ChevronRight size={12} /> PROJECTS <ChevronRight size={12} /> {folderName}</span><label className="file-search"><Search size={14} aria-hidden="true" /><input aria-label="Search project files" placeholder="Find a file…" value={query} onChange={event => setQuery(event.target.value)} /></label></div>
          <div className="explorer-body">
            <aside className="explorer-sidebar"><p>QUICK ACCESS</p><nav aria-label="Project folders">{FOLDERS.map(({ value, label, icon: Icon }) => <button key={value} aria-pressed={folder === value} onClick={() => { setFolder(value); soundFx.playConfirm(); }}><Icon size={17} aria-hidden="true" /><span>{label}</span><small>{filterProjects(projects, [value]).length}</small></button>)}</nav><div className="drive-label"><HardDrive size={23} aria-hidden="true" /><span>PORTFOLIO DRIVE<small>{projects.length} project files</small></span></div></aside>
            <div className="file-list"><div className="file-list-heading"><span>{folderName}</span><span>SELECT A FILE TO INSPECT</span></div><div className="project-files" aria-label="Project files">
              {visible.map(project => <button className={`project-file ${selected?.id === project.id ? "file-selected" : ""}`} key={project.id} aria-pressed={selected?.id === project.id} onClick={() => { setSelectedId(project.id); soundFx.playConfirm(); }}>
                <span className={`file-icon ${project.category.includes("Game Development") ? "game-file" : ""}`}><FileCode2 size={30} strokeWidth={1.25} aria-hidden="true" /><small>{project.category.includes("Game Development") ? "GAME" : "BUILD"}</small></span><span>{project.title}</span><small>.project</small>
              </button>)}
              {visible.length === 0 && <p className="file-empty" role="status">No matching files.<br />Try another folder or search.</p>}
            </div></div>
            <aside className="file-inspector" aria-label="Selected project preview" aria-live="polite">
              {selected ? <><div className="file-preview">{selected.previewImage && <Image src={selected.previewImage} alt={`${selected.title} preview`} fill sizes="(max-width: 700px) 85vw, 320px" />}</div><div className="inspector-copy"><p className="eyebrow">FILE PREVIEW / {selected.status === "live" ? "RELEASED" : selected.status.toUpperCase()}</p><h2>{selected.title}</h2><p>{selected.shortDescription}</p><div className="file-toolkit">{selected.techStack.map(tech => <span key={tech}>{tech}</span>)}</div><a className="open-project-file" href={`/projects/${selected.id}`}>Open project file <ArrowUpRight size={16} aria-hidden="true" /></a></div></> : <div className="inspector-copy"><FileCode2 size={32} aria-hidden="true" /><p>Select a project file to see its contents.</p></div>}
            </aside>
          </div>
          <div className="explorer-status" role="status"><span>{visible.length} {visible.length === 1 ? "file" : "files"}{query && ` matching “${query}”`}</span><span>{selected ? `${selected.title}.project` : "No file selected"}</span></div>
        </div>
      </div>
      <div className="desktop-taskbar"><Link href="/" onClick={() => soundFx.playCancel()}><Gamepad2 size={17} aria-hidden="true" /> HIDEOUT</Link><span><FolderOpen size={15} aria-hidden="true" /> Project explorer</span><small>BUILD / 2026</small></div>
    </div>
    <div className="monitor-bottom"><span>BEHIND THE PLAY.</span><div className="monitor-vents" aria-hidden="true" /><span className="monitor-power"><i /> POWER</span></div>
  </section>;
}
