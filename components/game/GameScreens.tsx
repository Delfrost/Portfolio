"use client";

import { useState } from "react";
import { ArrowUpRight, BookOpen, Check, Code2, Gamepad2, Mail, Monitor, Radio, Settings2, SlidersHorizontal, Volume2, Wrench } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { soundFx } from "@/lib/sound";
import type { MenuScreen } from "@/lib/game-menu";
import type { SkillCategory, TimelineEntry } from "@/lib/types";

type Props = {
  screen: MenuScreen; skills: SkillCategory[]; timeline: TimelineEntry[];
  soundEnabled: boolean; toggleSound: () => void; scanlines: boolean; toggleScanlines: () => void;
  motion: boolean; toggleMotion: () => void;
};

export function GameScreens({ screen, skills, timeline, soundEnabled, toggleSound, scanlines, toggleScanlines, motion, toggleMotion }: Props) {
  switch (screen) {
    case "about": return <div className="dossier">
      <aside className="dossier-id"><span className="file-tab">PERSONNEL / 001</span><div className="id-portrait" aria-hidden="true"><Gamepad2 size={85} strokeWidth={1} /><span>PLAYER ONE</span><i /></div><p className="eyebrow">CALLSIGN</p><h2>DELFROST</h2><p>Game developer<br />Software engineer</p><div className="id-barcode" aria-hidden="true" /><span className="id-number">AV / DEVELOPER / 2026</span><div className="file-stamp">ALWAYS<br />A PLAYER</div></aside>
      <article className="dossier-page"><div className="paper-topline"><span>THE PERSON BEHIND THE PLAY</span><span>01 / 01</span></div><p className="paper-kicker">MEET THE DEVELOPER</p><h2>Anant Vijay<span>.</span></h2><p className="dossier-lead">Making the invisible<br />feel alive.</p><div className="dossier-body"><p>I’m a computer science graduate from Parul University who loves building interactive worlds and the systems that make them work.</p><p>From physics and NPC behavior in <em>The Job</em> to the reflex-driven loop of <em>TypeSlayer</em>, I’m interested in that moment when code becomes something you can feel.</p><p>My work also spans full-stack applications, computer vision, and real-time data pipelines. Different tools. The same curiosity.</p></div><dl className="dossier-facts"><div><dt>MAIN CLASS</dt><dd>Game Development</dd></div><div><dt>SECONDARY CLASS</dt><dd>Full-Stack Engineering</dd></div><div><dt>NEXT CHECKPOINT</dt><dd>Data Analyst · Capgemini (incoming)</dd></div></dl><a href="https://github.com/Delfrost" target="_blank" rel="noopener noreferrer" className="paper-link"><GithubIcon className="w-4 h-4" /> More of what I build <ArrowUpRight size={16} aria-hidden="true" /></a><p className="paper-signature">Anant Vijay</p></article>
    </div>;
    case "skills": return <SkillWorkbench skills={skills} />;
    case "experience": return <FieldJournal timeline={timeline} />;
    case "contact": return <ContactRadio />;
    case "options": return <div className="settings-console">
      <div className="console-top"><span><SlidersHorizontal size={19} aria-hidden="true" /> HIDEOUT CONTROL SYSTEM</span><span>USER PREFERENCES</span></div>
      <div className="console-body"><div className="settings-bank"><p className="eyebrow">ADJUST YOUR EXPERIENCE</p><h2>Make yourself<br />at home.</h2><Option icon={Volume2} number="01" label="Interface sounds" description="Selection tones and menu feedback." enabled={soundEnabled} onToggle={toggleSound} /><Option icon={Monitor} number="02" label="CRT scanlines" description="Subtle analog screen texture." enabled={scanlines} onToggle={toggleScanlines} /><Option icon={Settings2} number="03" label="Ambient motion" description="Camera journeys and scene animation." enabled={motion} onToggle={toggleMotion} /></div>
      <aside className="settings-reference"><div className="settings-readout"><span>SYSTEM CONFIGURATION</span><p>AUDIO <b>{soundEnabled ? "ENABLED" : "MUTED"}</b></p><p>DISPLAY <b>{scanlines ? "ANALOG" : "CLEAN"}</b></p><p>MOTION <b>{motion ? "ENABLED*" : "STILL"}</b></p><small>* System reduced motion takes priority.</small></div><h3>Keyboard controls</h3><div className="keyboard-guide"><p><kbd>↑ ↓</kbd> Select a menu item</p><p><kbd>Enter</kbd> Open selection</p><p><kbd>Esc</kbd> Return to hideout</p><p><kbd>1–7</kbd> Switch scenes</p><p><kbd>M</kbd> Sound <kbd>T</kbd> Scanlines</p></div><p className="panel-footnote">Preferences are saved on this device when browser storage is available.</p></aside></div><div className="console-bottom"><span>DELFROST / CONFIGURATION UNIT</span><span><i /> SYSTEM READY</span></div>
    </div>;
    default: return null;
  }
}

function SkillWorkbench({ skills }: { skills: SkillCategory[] }) {
  const categories = [...skills].sort((a, b) => Number(b.accent === "game") - Number(a.accent === "game"));
  const [activeIndex, setActiveIndex] = useState(0);
  const active = categories[activeIndex];
  const Icon = active.accent === "game" ? Gamepad2 : active.accent === "web" ? Code2 : Monitor;
  return <div className="workbench"><div className="workbench-rail"><span><Wrench size={18} aria-hidden="true" /> THE TOOL CHEST</span><span>TOOLS FOR THE NEXT BUILD</span></div><div className="workbench-body"><aside className="drawer-selector"><p className="eyebrow">OPEN A DRAWER</p>{categories.map((category, index) => <button key={category.category} aria-pressed={activeIndex === index} onClick={() => { setActiveIndex(index); soundFx.playConfirm(); }}><span>0{index + 1}</span><div><strong>{category.category}</strong><small>{category.skills.length} TOOLS</small></div><i aria-hidden="true" /></button>)}<div className="workbench-note"><Wrench size={32} strokeWidth={1} aria-hidden="true" /><p>An evolving toolkit,<br />built through the projects I ship.</p></div></aside><section className="tool-drawer" key={active.category}><header><Icon size={30} aria-hidden="true" /><div><p className="eyebrow">DRAWER / 0{activeIndex + 1}</p><h2>{active.category}</h2></div></header><div className="tool-slots">{active.skills.map((skill, index) => <div className="tool-slot" key={skill} style={{ "--slot": index } as React.CSSProperties}><span className="tool-slot-number">{String(index + 1).padStart(2, "0")}</span><Icon size={26} strokeWidth={1.25} aria-hidden="true" /><h3>{skill}</h3><span className="tool-equipped"><Check size={11} aria-hidden="true" /> IN TOOLKIT</span></div>)}</div><div className="drawer-bottom"><span>NO SHORTCUTS TO GOOD CRAFT.</span><span>{active.skills.length} / {active.skills.length} TOOLS PRESENT</span></div></section></div></div>;
}

function FieldJournal({ timeline }: { timeline: TimelineEntry[] }) {
  const [selected, setSelected] = useState(0);
  const entry = timeline[selected];
  if (!entry) return <p>No journal entries yet.</p>;
  return <div className="field-journal"><aside className="journal-index"><div className="journal-brand"><BookOpen size={27} strokeWidth={1.3} aria-hidden="true" /><span>FIELD NOTES<br /><b>A DEVELOPER’S JOURNEY</b></span></div><p className="journal-intro">Every build leaves a mark.<br />These are a few of mine.</p><nav aria-label="Journey checkpoints">{timeline.map((item, index) => <button key={item.id} aria-pressed={selected === index} onClick={() => { setSelected(index); soundFx.playConfirm(); }}><span className="journal-node">{String(index + 1).padStart(2, "0")}</span><div><small>{item.date}</small><strong>{item.organization}</strong></div><span className={`journal-state ${item.status}`} aria-label={item.status}>{item.status === "complete" ? <Check size={14} /> : "·"}</span></button>)}</nav><p className="journal-index-footer">THE STORY IS STILL BEING WRITTEN.</p></aside><article className="journal-page" key={entry.id}><div className="paper-topline"><span>CHECKPOINT / {String(selected + 1).padStart(2, "0")}</span><span>{entry.date}</span></div><span className="journal-page-status">{entry.status === "complete" ? "COMPLETED CHAPTER" : entry.status === "upcoming" ? "NEXT CHAPTER" : "CHAPTER IN PROGRESS"}</span><h2>{entry.title}</h2><h3>{entry.organization}</h3><div className="journal-rule" /><p>{entry.description}</p><div className="journal-annotation"><span>FIELD NOTE</span><p>{entry.type === "education" ? "Where the foundations took shape." : entry.type === "training" ? "Taking the craft beyond the classroom." : entry.type === "freelance" ? "Real people. Real problems. Working software." : "A new chapter is waiting to begin."}</p></div><div className="journal-page-number">{String(selected + 1).padStart(2, "0")} <span>/ {String(timeline.length).padStart(2, "0")}</span></div></article></div>;
}

function ContactRadio() {
  const [channel, setChannel] = useState<"email" | "github">("email");
  return <div className="radio-console"><div className="radio-hardware" aria-hidden="true"><div className="radio-speaker" /><div className="radio-dial"><i /></div><span>TRANSMISSION UNIT / 01</span></div><div className="radio-content"><div className="radio-topline"><span><Radio size={17} aria-hidden="true" /> CO-OP FREQUENCY</span><span><i /> CHANNEL OPEN</span></div><div className="radio-display"><div className="frequency-scale" aria-hidden="true">{Array.from({ length: 32 }, (_, i) => <i key={i} />)}<b /></div><p>LET’S BUILD SOMETHING</p><h2>{channel === "email" ? "Make contact." : "Follow the signal."}</h2><div className="signal-wave" aria-hidden="true">{Array.from({ length: 32 }, (_, i) => <i key={i} style={{ "--bar": i, height: `${8 + Math.abs(Math.sin(i * .8)) * 30}px` } as React.CSSProperties} />)}</div><span>{channel === "email" ? "CH 01 / DIRECT TRANSMISSION" : "CH 02 / CODE FREQUENCY"}</span></div><div className="channel-selector" aria-label="Contact channels"><button aria-pressed={channel === "email"} onClick={() => { setChannel("email"); soundFx.playConfirm(); }}><Mail size={16} aria-hidden="true" /> 01 / EMAIL</button><button aria-pressed={channel === "github"} onClick={() => { setChannel("github"); soundFx.playConfirm(); }}><GithubIcon className="w-4 h-4" /> 02 / GITHUB</button></div><div className="contact-transmission" key={channel}><p>{channel === "email" ? "Have a game project, a world in mind, or an interesting engineering challenge? I’d love to hear about it." : "Explore the code, follow ongoing builds, or find a starting point for our next collaboration."}</p>{channel === "email" ? <><div className="email-line"><a href="mailto:anantvijay239@gmail.com">anantvijay239@gmail.com</a><CopyEmailButton email="anantvijay239@gmail.com" /></div><a className="game-action" href="mailto:anantvijay239@gmail.com"><Mail size={17} aria-hidden="true" /> Send a transmission <ArrowUpRight size={17} aria-hidden="true" /></a><small>Opens your preferred mail app.</small></> : <><a className="game-action" href="https://github.com/Delfrost" target="_blank" rel="noopener noreferrer"><GithubIcon className="w-4 h-4" /> GitHub / Delfrost <ArrowUpRight size={16} aria-hidden="true" /></a><small>Opens GitHub in a new tab.</small></>}</div></div></div>;
}

function Option({ icon: Icon, number, label, description, enabled, onToggle }: {
  icon: typeof Volume2; number: string; label: string; description: string; enabled: boolean; onToggle: () => void;
}) {
  return <div className="option-row"><span className="option-number">{number}</span><Icon size={22} aria-hidden="true" /><div><h3>{label}</h3><p>{description}</p></div><button type="button" role="switch" aria-checked={enabled} aria-label={label} onClick={onToggle} className={`option-switch ${enabled ? "enabled" : ""}`}><span>{enabled ? "ON" : "OFF"}</span><i aria-hidden="true" /></button></div>;
}
