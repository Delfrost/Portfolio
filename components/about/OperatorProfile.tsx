"use client";

import { User, Cpu, ShieldCheck, MapPin, Award, ArrowUpRight, FileText } from "lucide-react";
import { soundFx } from "@/lib/sound";

export function OperatorProfile() {
  const stats = [
    { label: "Full-Stack Architecture", value: 92, color: "bg-red-500" },
    { label: "Log Telemetry & ELK Pipelines", value: 89, color: "bg-emerald-500" },
    { label: "Computer Vision & YOLO", value: 86, color: "bg-cyan-500" },
    { label: "Interactive Physics & Game Loops", value: 84, color: "bg-amber-500" },
    { label: "Production Reliability & Clean Code", value: 95, color: "bg-indigo-500" },
  ];

  return (
    <section id="about" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Tactical Section Header */}
      <div className="flex flex-col gap-2 mb-10">
        <div className="flex items-center gap-2 font-mono text-xs text-red-400">
          <span className="font-bold">02 // OPERATOR DOSSIER</span>
          <span className="text-white/20">|</span>
          <span className="text-muted-foreground uppercase">PLAYER PROFILE &amp; CAPABILITIES</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-game font-bold tracking-tight text-foreground flex items-center gap-3">
          <span>OPERATOR CREDENTIALS</span>
          <span className="text-xs font-mono font-normal px-2.5 py-0.5 rounded-sm bg-red-500/10 text-red-400 border border-red-500/30">
            RECORD VERIFIED
          </span>
        </h2>
        <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
          Comprehensive dossier detailing software engineering background, production enterprise delivery, and analytical foundations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Tactical Character Sheet (RPG / Game Dossier) */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="hud-box p-6 rounded-sm border border-white/10 bg-[#0d1017] shadow-xl">
            {/* Header of Dossier Card */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-sm bg-red-950/40 border border-red-500/40 flex items-center justify-center text-red-400">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-game font-bold text-sm text-foreground">ANANT VIJAY</h3>
                  <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
                    ID: AV-8086-CSE
                  </span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-xs font-mono text-[10px] bg-emerald-950/30 text-emerald-400 border border-emerald-500/30">
                ACTIVE
              </span>
            </div>

            {/* Tactical Attributes List */}
            <div className="flex flex-col gap-3 font-mono text-xs pb-5 border-b border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">ROLE CLASS:</span>
                <span className="text-foreground font-semibold">Software Engineer</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">AFFILIATION:</span>
                <span className="text-emerald-400 font-semibold">Capgemini (Incoming)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">EDUCATION:</span>
                <span className="text-foreground">B.Tech CSE &apos;26</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">INSTITUTION:</span>
                <span className="text-foreground">Parul University</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">LOCATION:</span>
                <span className="text-foreground flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-red-400" />
                  <span>Vadodara, India</span>
                </span>
              </div>
            </div>

            {/* Attribute Stat Bars (RPG Stats) */}
            <div className="pt-4 flex flex-col gap-3.5">
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                // SYSTEM PROFICIENCY GAUGES
              </span>
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-muted-foreground text-[11px]">{s.label}</span>
                    <span className="text-foreground font-semibold">{s.value}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-xs bg-white/5 overflow-hidden border border-white/5">
                    <div
                      className={`h-full ${s.color} transition-all duration-700 ease-out`}
                      style={{ width: `${s.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Mission Briefing Narrative & Operational Highlights */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="hud-box p-6 sm:p-7 rounded-sm border border-white/10 bg-[#0e1118]/80 shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 font-mono text-xs">
              <span className="text-red-400 font-game font-bold tracking-wider">// MISSION SUMMARY</span>
              <span className="text-muted-foreground text-[11px]">SYS-STATUS: DEPLOYMENT READY</span>
            </div>

            <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
              I am a software engineer focused on building durable full-stack applications, distributed telemetry pipelines, and interactive systems. I bridge the gap between engineering rigor and engaging user interfaces.
            </p>

            <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
              In freelance practice, I architected and delivered a two-phase custom enterprise resource planning (ERP) system for automotive operations at <strong className="text-foreground">JDM Jagdamba Garage</strong>, solving invoicing, parts inventory, and operational scheduling. On the data infrastructure side, I created real-time log ingestion and security anomaly detection engines with the <strong className="text-foreground">ELK Stack</strong>, along with edge object detection models with <strong className="text-foreground">YOLO</strong> and OCR.
            </p>

            <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
              My engineering philosophy revolves around dependable architecture, minimal bloat, strict TypeScript safety, and systems that operate reliably under real load.
            </p>

            {/* Tactical Highlight Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
              <div className="p-3 rounded-xs border border-white/10 bg-white/5 flex flex-col gap-1">
                <span className="font-mono text-red-400 text-xs font-bold">CLIENT ERP</span>
                <span className="text-xs text-muted-foreground">Invoicing, parts inventory &amp; scheduling</span>
              </div>
              <div className="p-3 rounded-xs border border-white/10 bg-white/5 flex flex-col gap-1">
                <span className="font-mono text-emerald-400 text-xs font-bold">LOG TELEMETRY</span>
                <span className="text-xs text-muted-foreground">Real-time ELK cluster anomaly analytics</span>
              </div>
              <div className="p-3 rounded-xs border border-white/10 bg-white/5 flex flex-col gap-1">
                <span className="font-mono text-amber-400 text-xs font-bold">SIMULATION &amp; ML</span>
                <span className="text-xs text-muted-foreground">Custom Unity physics loops &amp; YOLO CV</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
              <a
                href="https://github.com/Delfrost"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundFx.playHover()}
                onClick={() => soundFx.playConfirm()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xs bg-red-600 hover:bg-red-500 text-white font-game text-xs font-bold tracking-wider uppercase transition-colors"
              >
                <span>OPEN GITHUB REPOSITORY</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://linkedin.com/in/anantvijay"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundFx.playHover()}
                onClick={() => soundFx.playConfirm()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xs border border-white/15 bg-card hover:border-white/30 text-foreground font-game text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                <span>LINKEDIN DOSSIER</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
