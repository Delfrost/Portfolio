"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight, Code2, Database, Gamepad2, Terminal, Shield, Play } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { soundFx } from "@/lib/sound";

export function Hero() {
  return (
    <section
      id="title"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
    >
      {/* Background ambient CRT glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-red-600/10 blur-[150px] pointer-events-none rounded-full"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-amber-500/10 blur-[130px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* RETRO CRT MONITOR CASING (Inspired by Reference 1 & Reference 2) */}
        <div className="crt-screen-frame rounded-2xl p-4 sm:p-7 md:p-10 relative overflow-hidden">
          {/* CRT Monitor Top Bezel / Header Bar */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 font-mono text-[11px] text-muted-foreground">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="crt-corner-dot" />
                <span className="crt-corner-dot" />
              </div>
              <span className="tracking-widest uppercase text-foreground/80 font-game font-bold">
                MONITOR-01 // RETRO WORKSTATION
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-400 font-bold hidden sm:inline">SIGNAL: LOCK (60 FPS)</span>
              </div>
              <span className="hidden md:inline text-white/30">|</span>
              <span className="hidden md:inline font-mono text-[10px] text-muted-foreground">
                BUILD: 2026.11 · KSIVA cf619
              </span>
            </div>
          </div>

          {/* Title Screen Inner Workspace */}
          <div className="flex flex-col items-start max-w-4xl">
            {/* Retro Arcade Header (Inspired by Ref 1 "2025 PORTFOLIO") */}
            <div className="flex flex-col gap-1 mb-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-sm border border-amber-500/30">
                <span>SYSTEM INITIALIZED</span>
                <span className="text-white/40">//</span>
                <span>CLEARANCE LEVEL: ALPHA</span>
              </div>

              <div className="mt-2">
                <span className="font-arcade text-lg sm:text-2xl md:text-3xl tracking-tight arcade-sunset-text select-none">
                  2026 PORTFOLIO
                </span>
              </div>
            </div>

            {/* Operator Main Name & Tagline */}
            <h1 className="font-game font-bold text-3xl sm:text-5xl md:text-6xl text-foreground tracking-tight leading-[1.1] mb-5">
              ANANT VIJAY
              <span className="block text-xl sm:text-2xl md:text-3xl font-semibold text-muted-foreground mt-2">
                Software Engineer &amp; Data Analyst
              </span>
            </h1>

            {/* Recruiter-ready concise executive summary */}
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-3xl font-sans">
              Incoming Data Analyst at <span className="text-foreground font-semibold">Capgemini</span>. I design and build production ERP platforms, real-time log telemetry pipelines, and interactive game systems with Next.js, FastAPI, Python, ELK, and Unity.
            </p>

            {/* "PRESS START" Interactive Game Menu Action Deck (Ref 1 & Ref 2) */}
            <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
              <Link
                href="#projects"
                onMouseEnter={() => soundFx.playHover()}
                onClick={() => soundFx.playConfirm()}
                className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-sm bg-red-600 hover:bg-red-500 text-white font-game font-bold text-sm tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(239,68,68,0.4)]"
              >
                <Play className="w-4 h-4 fill-white group-hover:translate-x-0.5 transition-transform" />
                <span>START MISSION (PROJECTS)</span>
              </Link>

              <Link
                href="#about"
                onMouseEnter={() => soundFx.playHover()}
                onClick={() => soundFx.playConfirm()}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm border border-white/15 bg-card hover:border-red-500/40 hover:bg-white/5 text-foreground font-game font-semibold text-sm tracking-wider uppercase transition-all"
              >
                <Shield className="w-4 h-4 text-red-400" />
                <span>OPERATOR PROFILE</span>
              </Link>

              <Link
                href="#contact"
                onMouseEnter={() => soundFx.playHover()}
                onClick={() => soundFx.playConfirm()}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm border border-white/15 bg-card hover:border-amber-500/40 hover:bg-white/5 text-foreground font-game font-semibold text-sm tracking-wider uppercase transition-all"
              >
                <Terminal className="w-4 h-4 text-amber-400" />
                <span>COMMUNICATIONS</span>
              </Link>

              <a
                href="https://github.com/Delfrost"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundFx.playHover()}
                onClick={() => soundFx.playConfirm()}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-sm border border-white/10 bg-card/60 hover:bg-card text-muted-foreground hover:text-foreground transition-colors font-mono text-xs"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GITHUB</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
              </a>
            </div>

            {/* Blinking Callout Line (Ref 1 inspired) */}
            <div className="flex items-center gap-2 mb-8 font-mono text-xs text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-retro-blink" />
              <span className="tracking-wide">
                PRESS <kbd className="px-1.5 py-0.5 rounded-xs bg-white/10 text-white font-mono text-[10px]">1-6</kbd> OR ARROW KEYS TO NAVIGATE GAME MODULES
              </span>
            </div>

            {/* TACTICAL CAPABILITY MODULES (3 Cards inspired by Ref 2 Workstation Monitors) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full pt-6 border-t border-white/10">
              {/* Sector 1 */}
              <div className="hud-box p-4 rounded-sm border border-white/10 bg-[#0e1118]/80 flex flex-col gap-2 hover:border-red-500/40 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-sm bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">BAY 01</span>
                </div>
                <h3 className="font-game font-bold text-sm text-foreground tracking-wide">
                  FULL-STACK &amp; ERP
                </h3>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                  Next.js, TypeScript, FastAPI, and client-facing business workflow engines.
                </p>
              </div>

              {/* Sector 2 */}
              <div className="hud-box p-4 rounded-sm border border-white/10 bg-[#0e1118]/80 flex flex-col gap-2 hover:border-emerald-500/40 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-sm bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Database className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">BAY 02</span>
                </div>
                <h3 className="font-game font-bold text-sm text-foreground tracking-wide">
                  DATA &amp; CV PIPELINES
                </h3>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                  ELK stack log streaming, anomaly detection, and YOLO computer vision models.
                </p>
              </div>

              {/* Sector 3 */}
              <div className="hud-box p-4 rounded-sm border border-white/10 bg-[#0e1118]/80 flex flex-col gap-2 hover:border-amber-500/40 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-sm bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Gamepad2 className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">BAY 03</span>
                </div>
                <h3 className="font-game font-bold text-sm text-foreground tracking-wide">
                  INTERACTIVE SYSTEMS
                </h3>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                  Physics engines, procedural game loops, and interactive graphics in Unity &amp; Phaser.
                </p>
              </div>
            </div>
          </div>

          {/* CRT Screen Bottom Bezel Screws */}
          <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/10 font-mono text-[10px] text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="crt-corner-dot" />
              <span>TERMINAL ID: AV-SYS-8086</span>
            </div>
            <div className="flex items-center gap-2">
              <span>SCAN FREQ: 15.75 kHz</span>
              <span className="crt-corner-dot" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
