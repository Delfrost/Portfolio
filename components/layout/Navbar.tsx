"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { GithubIcon } from "@/components/ui/Icons";
import { Menu, X, Tv, Volume2, VolumeX, Terminal, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { soundFx } from "@/lib/sound";
import { useGameUi } from "@/components/ui/GameScreenOverlay";

const GAME_NAV_ITEMS = [
  { id: "title", key: "1", name: "TITLE SCREEN", href: "#title" },
  { id: "about", key: "2", name: "PROFILE", href: "#about" },
  { id: "projects", key: "3", name: "MISSIONS", href: "#projects" },
  { id: "skills", key: "4", name: "LOADOUT", href: "#skills" },
  { id: "experience", key: "5", name: "MISSION LOG", href: "#experience" },
  { id: "contact", key: "6", name: "COMMS", href: "#contact" },
];

export function Navbar() {
  const { scanlines, toggleScanlines, soundEnabled, toggleSound, activeSection, setActiveSection } = useGameUi();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Dynamic active section spy
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sectionElements = GAME_NAV_ITEMS.map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      })).filter((item) => item.el !== null);

      const scrollPos = window.scrollY + 220;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const item = sectionElements[i];
        if (item.el && item.el.offsetTop <= scrollPos) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setActiveSection]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    soundFx.playConfirm();
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 font-game",
        isScrolled
          ? "bg-[#08090c]/90 backdrop-blur-md border-b border-white/10 py-2.5 shadow-2xl"
          : "bg-transparent py-4 border-b border-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand / Player Tag */}
        <Link
          href="#title"
          onClick={(e) => handleNavClick(e, "#title", "title")}
          onMouseEnter={() => soundFx.playHover()}
          className="group flex items-center gap-3 select-none"
        >
          <div className="w-8 h-8 rounded-sm bg-red-950/40 border border-red-500/50 flex items-center justify-center text-red-500 font-mono text-xs font-bold shadow-[0_0_10px_rgba(239,68,68,0.3)] group-hover:border-red-400 transition-colors">
            P1
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-game font-bold tracking-wider text-sm text-foreground group-hover:text-red-400 transition-colors">
                ANANT VIJAY
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
              CAPGEMINI // DEV '26
            </span>
          </div>
        </Link>

        {/* Desktop Game Menu Navigation (Reference 2 style) */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#0e1118]/80 border border-white/10 rounded-md px-3 py-1.5 backdrop-blur-md shadow-inner">
          {GAME_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.id)}
                onMouseEnter={() => soundFx.playHover()}
                className={cn(
                  "relative flex items-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-wider transition-all duration-150 uppercase rounded-sm select-none",
                  isActive
                    ? "text-red-400 bg-red-500/10 shadow-[inset_0_0_12px_rgba(239,68,68,0.2)]"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                {/* Red Glowing Pointer Arrow (Reference 2) */}
                <span
                  className={cn(
                    "text-xs transition-opacity duration-150 font-mono",
                    isActive ? "opacity-100 text-red-500 font-bold" : "opacity-0 text-transparent"
                  )}
                  aria-hidden="true"
                >
                  ▶
                </span>
                <span>{item.name}</span>
                <span className="font-mono text-[9px] text-muted-foreground/50 opacity-60 ml-0.5">
                  [{item.key}]
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Tactical HUD Controls (CRT Toggle, SFX Toggle, Github, Comms) */}
        <div className="hidden sm:flex items-center gap-2">
          {/* CRT Scanline Toggle */}
          <button
            onClick={toggleScanlines}
            onMouseEnter={() => soundFx.playHover()}
            className={cn(
              "px-2.5 py-1.5 rounded-sm border text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer",
              scanlines
                ? "border-emerald-500/40 bg-emerald-950/20 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.2)]"
                : "border-white/10 bg-card text-muted-foreground hover:text-foreground"
            )}
            title="Toggle CRT Scanlines [Hotkey: T]"
            aria-label="Toggle CRT Scanlines"
          >
            <Tv className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold">CRT {scanlines ? "ON" : "OFF"}</span>
          </button>

          {/* Sound FX Toggle */}
          <button
            onClick={toggleSound}
            onMouseEnter={() => soundFx.playHover()}
            className={cn(
              "px-2.5 py-1.5 rounded-sm border text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer",
              soundEnabled
                ? "border-amber-500/40 bg-amber-950/20 text-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.2)]"
                : "border-white/10 bg-card text-muted-foreground hover:text-foreground"
            )}
            title="Toggle Retro Sound Effects [Hotkey: M]"
            aria-label="Toggle Sound Effects"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span className="text-[10px] font-bold">SFX</span>
          </button>

          {/* GitHub Relay */}
          <a
            href="https://github.com/Delfrost"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => soundFx.playHover()}
            onClick={() => soundFx.playConfirm()}
            className="w-8 h-8 flex items-center justify-center rounded-sm border border-white/10 bg-card text-muted-foreground hover:text-foreground hover:border-white/20 transition-colors"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-3.5 h-3.5" />
          </a>

          {/* Direct Comms CTA */}
          <Link
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact", "contact")}
            onMouseEnter={() => soundFx.playHover()}
            className="px-3 py-1.5 rounded-sm bg-red-600 hover:bg-red-500 text-white font-game text-xs font-bold tracking-wider uppercase transition-all shadow-[0_0_12px_rgba(239,68,68,0.4)] flex items-center gap-1.5"
          >
            <span>COMMS</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={toggleScanlines}
            className="p-1.5 rounded-sm border border-white/10 bg-card text-muted-foreground"
            aria-label="Toggle Scanlines"
          >
            <Tv className="w-4 h-4" />
          </button>
          <button
            onClick={toggleSound}
            className="p-1.5 rounded-sm border border-white/10 bg-card text-muted-foreground"
            aria-label="Toggle Sound"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            onClick={() => {
              soundFx.playConfirm();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="w-8 h-8 flex items-center justify-center rounded-sm border border-red-500/40 bg-card text-red-400"
            aria-label="Toggle mobile game menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown (Tactical Console Style) */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-red-500/20 bg-[#0a0c12]/95 backdrop-blur-xl px-5 py-5 flex flex-col gap-2 mt-2">
          <div className="flex items-center justify-between pb-2 mb-1 border-b border-white/10 text-[10px] font-mono text-muted-foreground">
            <span>// NAVIGATION TERMINAL</span>
            <span className="text-emerald-400">STATUS: ACTIVE</span>
          </div>

          {GAME_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.id)}
                className={cn(
                  "flex items-center justify-between py-2.5 px-3 rounded-sm text-xs font-game tracking-wider uppercase transition-colors",
                  isActive
                    ? "bg-red-500/15 text-red-400 font-bold border-l-2 border-red-500"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                <div className="flex items-center gap-2">
                  <span className={cn("text-xs font-mono", isActive ? "text-red-500" : "opacity-0")}>
                    ▶
                  </span>
                  <span>{item.name}</span>
                </div>
                <span className="font-mono text-[10px] text-muted-foreground">0{item.key}</span>
              </Link>
            );
          })}

          <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-between">
            <a
              href="https://github.com/Delfrost"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-muted-foreground hover:text-foreground flex items-center gap-2"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Delfrost</span>
            </a>
            <Link
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact", "contact")}
              className="text-xs font-game font-bold px-3 py-1.5 rounded-sm bg-red-600 text-white"
            >
              TRANSMIT COMMS
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
