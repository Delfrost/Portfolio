"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { m, useAnimationControls } from "framer-motion";
import { ArrowDown, ArrowUp, ArrowUpRight, ChevronLeft, ChevronRight, Gamepad2, Settings2, Volume2, VolumeX } from "lucide-react";
import { useGameUi } from "@/components/ui/GameScreenOverlay";
import { MENU_ITEMS, SCENES, cameraPose, nextMenuIndex, screenFromHash, screenFromPath, screenHref } from "@/lib/game-menu";
import { soundFx } from "@/lib/sound";
import type { Project } from "@/lib/types";

const ExperienceContext = createContext({ motion: true, toggleMotion: () => {}, reducedMotion: false });
export const useExperience = () => useContext(ExperienceContext);

export function GameMenu({ projects, children }: { projects: Project[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const screen = screenFromPath(pathname);
  const [selected, setSelected] = useState(1);
  const [motion, setMotion] = useState(true);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [viewport, setViewport] = useState({ width: 1440, height: 900 });
  const [systemReducedMotion, setSystemReducedMotion] = useState(true);
  const reducedMotion = !motion || systemReducedMotion;
  const { soundEnabled, toggleSound } = useGameUi();
  const menuRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const games = projects.filter(project => project.category.includes("Game Development"));
  const featured = games[featuredIndex] ?? projects[0];
  const current = MENU_ITEMS.find(item => item.id === screen)!;
  const camera = useAnimationControls();
  const previousScreen = useRef(screen);

  useEffect(() => {
    const resize = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    resize();
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setSystemReducedMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    try { setMotion(localStorage.getItem("game_motion") !== "false"); } catch { /* Storage is optional. */ }
    const legacyLink = () => {
      const legacy = screenFromHash(window.location.hash);
      if (window.location.pathname === "/" && legacy !== "title") router.replace(screenHref(legacy));
    };
    legacyLink();
    window.addEventListener("resize", resize);
    window.addEventListener("hashchange", legacyLink);
    return () => { window.removeEventListener("resize", resize); window.removeEventListener("hashchange", legacyLink); media.removeEventListener("change", syncMotion); };
  }, [router]);

  useEffect(() => {
    const travelling = previousScreen.current !== screen;
    camera.start({ ...cameraPose(screen, viewport.width, viewport.height),
      transition: { duration: reducedMotion || !travelling ? 0 : .95, ease: [.65, 0, .2, 1] },
    });
    previousScreen.current = screen;
  }, [screen, viewport, reducedMotion, camera]);

  useEffect(() => {
    setSelected(screen === "title" ? 1 : MENU_ITEMS.findIndex(item => item.id === screen));
    if (screen === "title") mainRef.current?.focus({ preventScroll: true });
  }, [screen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || event.isComposing || target.closest("input, textarea, select, [contenteditable=true]")) return;
      if (event.key === "Escape") {
        event.preventDefault(); router.push("/"); soundFx.playCancel(); return;
      }
      if (/^[1-7]$/.test(event.key)) {
        event.preventDefault(); router.push(screenHref(MENU_ITEMS[Number(event.key) - 1].id)); soundFx.playConfirm(); return;
      }
      if (screen === "title" && (target === document.body || target === mainRef.current || menuRef.current?.contains(target))) {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const index = nextMenuIndex(selected, event.key === "ArrowDown" ? 1 : -1);
          setSelected(index); menuRef.current?.querySelectorAll<HTMLAnchorElement>("a")[index]?.focus(); soundFx.playHover();
        } else if (event.key === "Enter" && !target.closest("a, button")) {
          event.preventDefault(); router.push(screenHref(MENU_ITEMS[selected].id)); soundFx.playConfirm();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, screen, router]);

  function toggleMotion() {
    setMotion(previous => {
      try { localStorage.setItem("game_motion", String(!previous)); } catch { /* Storage is optional. */ }
      return !previous;
    });
  }

  return <ExperienceContext.Provider value={{ motion, toggleMotion, reducedMotion }}>
    <div className={`game-shell experience-shell ${reducedMotion ? "motion-paused" : ""} ${screen !== "title" ? "destination-open" : ""}`} data-screen={screen}>
      <a className="game-skip" href="#game-content">Skip to content</a>
      <div className="game-environment" aria-hidden="true">
        <m.div className="camera-rig" initial={false} animate={camera} data-camera={screen}>
          <Image src="/images/developer-hideout.webp" alt="" fill priority sizes="100vw" className="environment-art" />
        </m.div>
        <div className="environment-shade" /><div className="window-light" />
        <div className="dust-field">{Array.from({ length: 16 }, (_, index) => <i key={index} style={{ "--i": index } as React.CSSProperties} />)}</div>
      </div>
      <header className="game-topbar">
        <Link href="/" className="game-brand" aria-label="Delfrost main menu" onClick={() => soundFx.playCancel()}><Gamepad2 size={21} aria-hidden="true" /><span>DELFROST<span className="brand-divider"> / </span><span className="brand-edition">DEVELOPER EDITION</span></span></Link>
        <div className="topbar-right"><span className="session-label">{screen === "title" ? "SINGLE PLAYER PORTFOLIO" : SCENES[screen].name.toUpperCase()}</span><span className="availability"><i /> OPEN TO COLLABORATE</span></div>
      </header>
      <main className={screen === "title" ? "game-stage" : "destination-stage"} id="game-content" tabIndex={-1} ref={mainRef}>
        {screen === "title" ? <>
          <aside className="game-sidebar">
            <div className="title-lockup"><p className="eyebrow">ANANT VIJAY’S</p><h1>BEHIND<br />THE <span>PLAY.</span></h1><div className="title-rule"><span /> A GAME DEVELOPER’S PORTFOLIO</div><p className="title-description">I build the systems.<br />You live the stories.</p></div>
            <nav className="game-navigation" aria-label="Portfolio game menu" ref={menuRef}>
              {MENU_ITEMS.map((item, index) => <Link key={item.id} href={screenHref(item.id)} onClick={() => soundFx.playConfirm()} onFocus={() => setSelected(index)} onMouseEnter={() => { setSelected(index); soundFx.playHover(); }} className={`game-menu-item ${selected === index ? "is-selected" : ""} ${screen === item.id ? "is-current" : ""}`} aria-current={screen === item.id ? "page" : undefined}><ChevronRight className="menu-pointer" size={19} aria-hidden="true" /><span>{item.label}</span><span className="menu-number">0{index + 1}</span>{item.id === "options" && <Settings2 size={15} aria-hidden="true" />}</Link>)}
            </nav>
          </aside>
          <div className="home-scene-info">
            <div className="scene-coordinate"><span /> THE DEVELOPER’S HIDEOUT <small>ENVIRONMENT / 01</small></div>
            {featured && <article className="featured-game"><div className="featured-top"><span>IN THE SPOTLIGHT</span><div><button aria-label="Previous featured game" onClick={() => setFeaturedIndex(index => (index + games.length - 1) % Math.max(games.length, 1))}><ChevronLeft size={16} /></button><span>0{featuredIndex + 1} / 0{games.length}</span><button aria-label="Next featured game" onClick={() => setFeaturedIndex(index => (index + 1) % Math.max(games.length, 1))}><ChevronRight size={16} /></button></div></div><a href={`/projects/${featured.id}`} className="featured-body"><div className="featured-image">{featured.previewImage && <Image src={featured.previewImage} alt="" fill sizes="100px" />}</div><div><span className="eyebrow">{featured.techStack.join(" / ")}</span><h2>{featured.title}</h2><p>{featured.id === "the-job-game" ? "A world of choices. A story of your own." : featured.shortDescription}</p><span className="featured-link">EXPLORE PROJECT <ArrowUpRight size={13} /></span></div></a></article>}
            <p className="scene-note"><span className="tiny-cross">+</span> A little code. A lot of possibility.</p>
          </div>
        </> : children}
      </main>
      <footer className="game-bottom-bar"><div className="control-hints">{screen === "title" ? <><span><kbd><ArrowUp size={11} /><ArrowDown size={11} /></kbd> NAVIGATE</span><span><kbd>↵</kbd> SELECT</span></> : <Link href="/"><kbd>ESC</kbd> HIDEOUT</Link>}</div><p className="bottom-message">{screen === "title" ? "Welcome to my corner of the game world." : current.subtitle}</p><div className="footer-controls"><button onClick={toggleSound} aria-pressed={soundEnabled} aria-label={`Sound ${soundEnabled ? "on" : "off"}. Toggle sound.`}>{soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}<span>SOUND {soundEnabled ? "ON" : "OFF"}</span></button><Link href="/options" onClick={() => soundFx.playConfirm()} aria-label="Open options"><Settings2 size={17} /></Link><span className="build-label">VOL. 01 / 2026</span></div></footer>
    </div>
  </ExperienceContext.Provider>;
}
