"use client";

import { useState } from "react";
import { CopyEmailButton } from "./CopyEmailButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Mail, Send, CheckCircle2, MapPin, Radio, Terminal, ShieldAlert } from "lucide-react";
import { soundFx } from "@/lib/sound";

export function ContactSection() {
  const email = "anantvijay239@gmail.com";
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.email || !formState.message) return;

    soundFx.playConfirm();
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
      formState.subject || `[Comms Dispatch] Portfolio Inquiry from ${formState.name}`
    )}&body=${encodeURIComponent(
      `SENDER: ${formState.name}\nREPLY-TO: ${formState.email}\n\nTRANSMISSION:\n${formState.message}`
    )}`;

    window.open(mailtoUrl, "_blank");
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Tactical Section Header */}
      <div className="flex flex-col gap-2 mb-10">
        <div className="flex items-center gap-2 font-mono text-xs text-red-400">
          <span className="font-bold">06 // COMMS RELAY</span>
          <span className="text-white/20">|</span>
          <span className="text-muted-foreground uppercase">SECURE TRANSMISSION FREQUENCY</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-game font-bold tracking-tight text-foreground flex items-center gap-3">
          <span>COMMUNICATION TERMINAL</span>
          <span className="text-xs font-mono font-normal px-2.5 py-0.5 rounded-sm bg-red-500/10 text-red-400 border border-red-500/30">
            CHANNEL OPEN
          </span>
        </h2>
        <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
          Whether you are evaluating candidates for software engineering roles, exploring data consulting, or discussing technical projects — establish uplink below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Direct Frequency / Satellite Relays */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Direct Frequency Card */}
          <div className="hud-box p-6 rounded-sm border border-white/10 bg-[#0e1118] shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 font-mono text-xs">
              <span className="text-red-400 font-bold flex items-center gap-2">
                <Radio className="w-4 h-4 animate-pulse" />
                <span>FREQ: 142.85 MHz</span>
              </span>
              <span className="text-emerald-400 text-[10px] uppercase">[ENCRYPTED]</span>
            </div>

            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              DIRECT SATELLITE DISPATCH
            </span>

            <a
              href={`mailto:${email}`}
              onMouseEnter={() => soundFx.playHover()}
              onClick={() => soundFx.playConfirm()}
              className="text-base sm:text-lg font-mono font-bold text-foreground hover:text-red-400 transition-colors break-all"
            >
              {email}
            </a>

            <div>
              <CopyEmailButton email={email} />
            </div>
          </div>

          {/* Coordinates & Channel Links */}
          <div className="hud-box p-6 rounded-sm border border-white/10 bg-[#0e1118]/80 shadow-xl flex flex-col gap-4">
            <div className="flex items-center gap-2.5 text-xs font-mono text-muted-foreground">
              <MapPin className="w-4 h-4 text-red-400" />
              <span>SECTOR: Vadodara / Gujarat, India [22.30° N, 73.18° E]</span>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
              <a
                href="https://github.com/Delfrost"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundFx.playHover()}
                onClick={() => soundFx.playConfirm()}
                className="flex items-center gap-2 px-3 py-2 rounded-xs border border-white/10 bg-white/5 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-red-500/40 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GITHUB RELAY</span>
              </a>

              <a
                href="https://linkedin.com/in/anantvijay"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundFx.playHover()}
                onClick={() => soundFx.playConfirm()}
                className="flex items-center gap-2 px-3 py-2 rounded-xs border border-white/10 bg-white/5 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-red-500/40 transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LINKEDIN UPLINK</span>
              </a>

              <a
                href={`mailto:${email}`}
                onMouseEnter={() => soundFx.playHover()}
                onClick={() => soundFx.playConfirm()}
                className="flex items-center gap-2 px-3 py-2 rounded-xs border border-white/10 bg-white/5 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-red-500/40 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>SMTP DIRECT</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Terminal Console Form */}
        <div className="lg:col-span-7">
          <div className="hud-box p-6 sm:p-8 rounded-sm border border-white/10 bg-[#0e1118] shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-6 border-b border-white/10 font-mono text-xs">
              <span className="text-foreground font-bold flex items-center gap-2">
                <Terminal className="w-4 h-4 text-red-400" />
                <span>CONSTRUCT TRANSMISSION PACKET</span>
              </span>
              <span className="text-muted-foreground text-[10px]">V2.6 PROTOCOL</span>
            </div>

            {submitted ? (
              <div className="py-10 flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 rounded-sm bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-game font-bold text-lg text-foreground tracking-wide">
                  TRANSMISSION PACKET DISPATCHED
                </h3>
                <p className="font-sans text-xs sm:text-sm text-muted-foreground max-w-md">
                  Your mail client has been primed with the encrypted message payload. You can also write directly to{" "}
                  <span className="text-foreground font-mono">{email}</span>.
                </p>
                <button
                  onClick={() => {
                    soundFx.playConfirm();
                    setSubmitted(false);
                    setFormState({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-3 text-xs font-mono text-red-400 hover:text-red-300 underline cursor-pointer uppercase tracking-wider"
                >
                  [TRANSMIT ANOTHER MESSAGE]
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-mono text-muted-foreground flex items-center gap-1.5"
                    >
                      <span>// SENDER CALLSIGN (NAME)</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="e.g. Sarah Connor / Recruiter"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className="px-3.5 py-2.5 rounded-xs border border-white/10 bg-black/50 text-sm font-sans text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-mono text-muted-foreground flex items-center gap-1.5"
                    >
                      <span>// RETURN FREQUENCY (EMAIL)</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="recruiter@enterprise.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="px-3.5 py-2.5 rounded-xs border border-white/10 bg-black/50 text-sm font-sans text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="subject"
                    className="text-xs font-mono text-muted-foreground flex items-center gap-1.5"
                  >
                    <span>// MISSION CODE / SUBJECT</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Engineering Role / Project Architecture Inquiry"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState({ ...formState, subject: e.target.value })
                    }
                    className="px-3.5 py-2.5 rounded-xs border border-white/10 bg-black/50 text-sm font-sans text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-mono text-muted-foreground flex items-center gap-1.5"
                  >
                    <span>// TRANSMISSION PAYLOAD (MESSAGE)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    placeholder="Enter project specifications, role overview, or inquiry details..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="px-3.5 py-2.5 rounded-xs border border-white/10 bg-black/50 text-sm font-sans text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-red-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  onMouseEnter={() => soundFx.playHover()}
                  className="mt-2 inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xs bg-red-600 hover:bg-red-500 text-white font-game font-bold text-sm tracking-wider uppercase transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)] cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>TRANSMIT DISPATCH</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
