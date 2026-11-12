"use client";

import { SkillCategory } from "@/lib/types";
import { Code2, Database, Gamepad2, ShieldAlert, Cpu, Layers } from "lucide-react";
import { soundFx } from "@/lib/sound";

export interface SkillsMatrixProps {
  categories: SkillCategory[];
}

const ICON_MAP: Record<string, typeof Code2> = {
  Code2: Code2,
  Database: Database,
  Gamepad2: Gamepad2,
};

const BAY_METADATA: Record<string, { bay: string; slot: string; color: string; badge: string }> = {
  web: {
    bay: "BAY-01",
    slot: "PRIMARY WEAPON // FULL-STACK",
    color: "border-red-500/40 text-red-400 bg-red-950/20",
    badge: "DPS: HIGH",
  },
  data: {
    bay: "BAY-02",
    slot: "HEAVY ORDNANCE // DATA & ML",
    color: "border-emerald-500/40 text-emerald-400 bg-emerald-950/20",
    badge: "TELEMETRY: REAL-TIME",
  },
  game: {
    bay: "BAY-03",
    slot: "TACTICAL GEAR // SYSTEMS & ENGINES",
    color: "border-amber-500/40 text-amber-400 bg-amber-950/20",
    badge: "TICK RATE: 60FPS",
  },
};

export function SkillsMatrix({ categories }: SkillsMatrixProps) {
  return (
    <section id="skills" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Tactical Section Header */}
      <div className="flex flex-col gap-2 mb-10">
        <div className="flex items-center gap-2 font-mono text-xs text-red-400">
          <span className="font-bold">04 // ARSENAL &amp; LOADOUT</span>
          <span className="text-white/20">|</span>
          <span className="text-muted-foreground uppercase">SYSTEM CAPABILITIES &amp; WEAPONS BAY</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-game font-bold tracking-tight text-foreground flex items-center gap-3">
          <span>EQUIPMENT INVENTORY</span>
          <span className="text-xs font-mono font-normal px-2.5 py-0.5 rounded-sm bg-red-500/10 text-red-400 border border-red-500/30">
            ALL MODULES ONLINE
          </span>
        </h2>
        <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
          Production-tested technologies deployed across high-throughput enterprise systems, distributed telemetry clusters, and interactive game engines.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((category) => {
          const Icon = ICON_MAP[category.icon] || Code2;
          const meta = BAY_METADATA[category.accent] || {
            bay: "BAY-00",
            slot: "TACTICAL MODULE",
            color: "border-white/20 text-foreground bg-white/5",
            badge: "CALIBRATED",
          };

          return (
            <div
              key={category.category}
              onMouseEnter={() => soundFx.playHover()}
              className="hud-box p-6 rounded-sm border border-white/10 bg-[#0e1118] flex flex-col justify-between hover:border-red-500/40 transition-all duration-200 shadow-xl group"
            >
              <div>
                {/* Bay Header */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10 font-mono text-[10px]">
                  <span className="text-muted-foreground">{meta.bay}</span>
                  <span className={`px-2 py-0.5 rounded-xs font-bold border ${meta.color}`}>
                    {meta.badge}
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-sm bg-black/60 border border-white/15 flex items-center justify-center text-foreground group-hover:border-red-500/50 transition-colors">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <h3 className="font-game font-bold text-foreground text-base tracking-wide">
                      {category.category}
                    </h3>
                    <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
                      {meta.slot}
                    </span>
                  </div>
                </div>

                {/* Tactical Skill Item Chips */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      onMouseEnter={() => soundFx.playHover()}
                      className="px-2.5 py-1 rounded-xs bg-[#151922] text-foreground/90 font-mono text-xs border border-white/10 hover:border-red-500/40 hover:text-white transition-colors cursor-default select-none flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-red-400/60" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Protocol Specification Readout */}
              <div className="pt-4 border-t border-white/10 font-mono text-xs text-muted-foreground leading-relaxed">
                <span className="text-white/40 block text-[10px] uppercase tracking-wider mb-1">
                  // DEPLOYMENT SCOPE
                </span>
                {category.accent === "web" &&
                  "Building responsive enterprise client dashboards, REST APIs, and business automation workflows."}
                {category.accent === "data" &&
                  "Ingesting streaming log telemetry, querying elastic clusters, and training real-time vision pipelines."}
                {category.accent === "game" &&
                  "Developing physics collision constraints, game loop state machines, and performant canvas graphics."}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
