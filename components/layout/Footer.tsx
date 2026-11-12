"use client";

import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Mail, ArrowUp, Terminal, Shield, Tv, Volume2 } from "lucide-react";
import { soundFx } from "@/lib/sound";
import { useGameUi } from "@/components/ui/GameScreenOverlay";

export function Footer() {
  const { scanlines, toggleScanlines, soundEnabled, toggleSound } = useGameUi();

  const handleScrollTop = () => {
    soundFx.playConfirm();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#07080b] mt-20 font-game">
      {/* Top Footer Strip */}
      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-game text-base font-bold tracking-wider text-foreground">
                ANANT VIJAY
              </span>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              Software Engineer &amp; Data Analyst · Incoming @ Capgemini · B.Tech CSE &apos;26
            </p>
          </div>

          {/* Social Relays */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/Delfrost"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundFx.playHover()}
              onClick={() => soundFx.playConfirm()}
              className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-xs border border-white/10 bg-white/5 hover:border-red-500/40"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/anantvijay"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundFx.playHover()}
              onClick={() => soundFx.playConfirm()}
              className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-xs border border-white/10 bg-white/5 hover:border-red-500/40"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="mailto:anantvijay239@gmail.com"
              onMouseEnter={() => soundFx.playHover()}
              onClick={() => soundFx.playConfirm()}
              className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-xs border border-white/10 bg-white/5 hover:border-red-500/40"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Authentic Game Bottom HUD (Reference 2 style) */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] text-muted-foreground">
          {/* System status */}
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">[SYS]</span>
            <span>ALL SYSTEMS NOMINAL · CAPGEMINI &apos;26</span>
          </div>

          {/* Controller / Keybind HUD shortcuts (Reference 2) */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded-xs bg-white/10 text-white font-mono text-[10px]">1-6</kbd>
              <span>JUMP SECTION</span>
            </span>
            <span className="text-white/20">·</span>
            <button
              onClick={toggleScanlines}
              onMouseEnter={() => soundFx.playHover()}
              className="flex items-center gap-1 hover:text-foreground cursor-pointer"
            >
              <kbd className="px-1.5 py-0.5 rounded-xs bg-white/10 text-white font-mono text-[10px]">T</kbd>
              <span>CRT {scanlines ? "ON" : "OFF"}</span>
            </button>
            <span className="text-white/20">·</span>
            <button
              onClick={toggleSound}
              onMouseEnter={() => soundFx.playHover()}
              className="flex items-center gap-1 hover:text-foreground cursor-pointer"
            >
              <kbd className="px-1.5 py-0.5 rounded-xs bg-white/10 text-white font-mono text-[10px]">M</kbd>
              <span>SFX {soundEnabled ? "ON" : "OFF"}</span>
            </button>
          </div>

          {/* Telemetry build stamp & back to top */}
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-muted-foreground/80">
              KSIVA cf619 · BUILD 44694.11235
            </span>
            <button
              onClick={handleScrollTop}
              onMouseEnter={() => soundFx.playHover()}
              className="flex items-center gap-1 text-red-400 hover:text-red-300 transition-colors uppercase font-bold cursor-pointer"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
