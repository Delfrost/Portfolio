"use client";

import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { useIsMounted } from "@/lib/useIsMounted";
import { Download, ArrowDown, Mail, GraduationCap, Briefcase } from "lucide-react";

const TAGLINES = [
  "Data Analyst @ Capgemini (Incoming)",
  "Full-Stack Software Engineer",
  "Game Developer (Unity & C#)",
  "Custom ERP & Enterprise Architect",
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isMounted = useIsMounted();

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % TAGLINES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused, shouldReduceMotion]);

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto w-full text-center flex flex-col items-center gap-8">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)]"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse" />
          <span>Available for Roles & Freelance Projects</span>
        </motion.div>

        {/* Main H1 Title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="space-y-4 max-w-4xl"
        >
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight text-[var(--text-primary)]">
            Hi, I&apos;m <span className="text-[var(--accent-primary)]">Anant Vijay</span>
          </h1>

          {/* Rotating Tagline Box */}
          <div
            className="h-12 sm:h-14 flex items-center justify-center overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            tabIndex={0}
            aria-label={`Current role focus: ${TAGLINES[index]}`}
          >
            {isMounted ? (
              <motion.p
                key={index}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="text-lg sm:text-2xl lg:text-3xl font-mono font-medium text-[var(--text-secondary)]"
              >
                <span className="text-[var(--accent-data)]">&lt;</span>
                {TAGLINES[index]}
                <span className="text-[var(--accent-data)]"> /&gt;</span>
              </motion.p>
            ) : (
              <p className="text-lg sm:text-2xl lg:text-3xl font-mono font-medium text-[var(--text-secondary)]">
                <span className="text-[var(--accent-data)]">&lt;</span>
                {TAGLINES[0]}
                <span className="text-[var(--accent-data)]"> /&gt;</span>
              </p>
            )}
          </div>
        </motion.div>

        {/* Credentials Lines */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-[var(--text-secondary)] font-mono"
        >
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
            <GraduationCap className="w-4 h-4 text-[var(--accent-primary)]" />
            <span>B.Tech CSE (2026, Parul University)</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
            <Briefcase className="w-4 h-4 text-[var(--accent-web)]" />
            <span>Co-Founder / Freelance Architect @ JDM Garage ERP</span>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-4"
        >
          <a href="/resume.pdf" download="Anant_Vijay_Resume.pdf" target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="lg" className="shadow-lg shadow-indigo-500/20">
              <Download className="w-4 h-4" />
              <span>Download Résumé</span>
            </Button>
          </a>
          <a href="#projects">
            <Button variant="secondary" size="lg">
              <span>View Projects</span>
              <ArrowDown className="w-4 h-4" />
            </Button>
          </a>
          <a href="#contact">
            <Button variant="outline" size="lg">
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
