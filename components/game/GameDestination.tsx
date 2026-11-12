"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { m } from "framer-motion";
import { MENU_ITEMS, SCENES, screenHref, type DestinationScreen } from "@/lib/game-menu";
import { useGameUi } from "@/components/ui/GameScreenOverlay";
import { useExperience } from "./GameMenu";
import { GameScreens } from "./GameScreens";
import { ProjectDesktop } from "./ProjectDesktop";
import { soundFx } from "@/lib/sound";
import type { Project, SkillCategory, TimelineEntry } from "@/lib/types";

export function GameDestination({ screen, projects, skills, timeline }: {
  screen: DestinationScreen; projects: Project[]; skills: SkillCategory[]; timeline: TimelineEntry[];
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const { motion, toggleMotion, reducedMotion } = useExperience();
  const { soundEnabled, toggleSound, scanlines, toggleScanlines } = useGameUi();
  const current = MENU_ITEMS.find(item => item.id === screen)!;
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [screen]);

  return <div className={`destination destination-${screen}`} key={screen}>
    <div className="destination-toolbar">
      <Link className="return-hideout" href="/" onClick={() => soundFx.playCancel()}><ArrowLeft size={16} aria-hidden="true" /> BACK TO HIDEOUT</Link>
      <nav aria-label="Scene navigation">{MENU_ITEMS.filter(item => item.id !== "title").map(item => <Link href={screenHref(item.id)} key={item.id} aria-current={screen === item.id ? "page" : undefined} onClick={() => soundFx.playConfirm()}>{SCENES[item.id].object}</Link>)}</nav>
    </div>
    <m.div className="scene-arrival" initial={{ opacity: 0, y: reducedMotion ? 0 : 22, scale: reducedMotion ? 1 : .97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: reducedMotion ? 0 : .42, duration: reducedMotion ? 0 : .52, ease: [.16, 1, .3, 1] }}>
      <header className="destination-heading"><div><p className="eyebrow">HIDEOUT / {SCENES[screen].object}</p><h1 ref={heading} tabIndex={-1}>{current.label}</h1></div><p>{current.subtitle}</p></header>
      {screen === "projects" ? <ProjectDesktop projects={projects} /> : <div className={`scene-prop prop-${screen}`}>
        <GameScreens screen={screen} skills={skills} timeline={timeline} soundEnabled={soundEnabled} toggleSound={toggleSound}
          scanlines={scanlines} toggleScanlines={toggleScanlines} motion={motion} toggleMotion={toggleMotion} />
      </div>}
    </m.div>
  </div>;
}
