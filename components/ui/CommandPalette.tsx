"use client";

import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/lib/types";
import { getCategoryAccent, getAccentColorVar } from "@/lib/utils";
import {
  Search, X, Hash, FolderGit2, Layers, History,
  Mail, ArrowRight, Command,
} from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  description: string;
  type: "nav";
  href: string;
  icon: React.ReactNode;
}

interface ProjectItem {
  id: string;
  label: string;
  description: string;
  type: "project";
  href: string;
  accent: string;
  categories: string[];
}

type PaletteItem = NavItem | ProjectItem;

const NAV_ITEMS: NavItem[] = [
  { id: "nav-projects", label: "Projects", description: "View all projects", type: "nav", href: "#projects", icon: <Layers className="w-4 h-4" /> },
  { id: "nav-skills", label: "Skills", description: "Technical competencies", type: "nav", href: "#skills", icon: <Hash className="w-4 h-4" /> },
  { id: "nav-experience", label: "Experience", description: "Timeline & education", type: "nav", href: "#experience", icon: <History className="w-4 h-4" /> },
  { id: "nav-contact", label: "Contact", description: "Get in touch", type: "nav", href: "#contact", icon: <Mail className="w-4 h-4" /> },
];

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
}

export function CommandPalette({ isOpen, onClose, projects }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Build project items from data
  const projectItems: ProjectItem[] = useMemo(
    () =>
      projects.map((p) => ({
        id: `project-${p.id}`,
        label: p.title,
        description: p.shortDescription,
        type: "project" as const,
        href: `#projects`,
        accent: getAccentColorVar(getCategoryAccent(p.category)),
        categories: p.category,
      })),
    [projects]
  );

  // Filter all items by query
  const filtered: PaletteItem[] = useMemo(() => {
    if (!query.trim()) return [...NAV_ITEMS, ...projectItems];
    const q = query.toLowerCase();
    const navMatches = NAV_ITEMS.filter(
      (n) => n.label.toLowerCase().includes(q) || n.description.toLowerCase().includes(q)
    );
    const projectMatches = projectItems.filter(
      (p) =>
        p.label.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categories.some((c) => c.toLowerCase().includes(q))
    );
    return [...navMatches, ...projectMatches];
  }, [query, projectItems]);

  // Reset on open
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleSelect = useCallback(
    (item: PaletteItem) => {
      if (item.href.startsWith("#")) {
        const el = document.querySelector(item.href);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        window.location.href = item.href;
      }
      onClose();
    },
    [onClose]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered[selectedIndex]) handleSelect(filtered[selectedIndex]);
      }
    },
    [filtered, selectedIndex, handleSelect]
  );

  // Scroll selected item into view
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const item = list.querySelector(`[data-index="${selectedIndex}"]`);
    if (item) item.scrollIntoView({ block: "nearest" });
  }, [selectedIndex]);

  const navResults = filtered.filter((i) => i.type === "nav");
  const projectResults = filtered.filter((i) => i.type === "project");

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Palette Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="fixed top-[15vh] left-1/2 -translate-x-1/2 z-50 w-full max-w-xl"
          >
            <div className="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden">
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)]">
                <Search className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search sections, projects, skills..."
                  className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none font-mono"
                  aria-autocomplete="list"
                  aria-controls="palette-results"
                  aria-activedescendant={filtered[selectedIndex] ? `palette-item-${filtered[selectedIndex].id}` : undefined}
                />
                <button
                  onClick={onClose}
                  type="button"
                  className="p-1 rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  aria-label="Close palette"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Results */}
              <ul
                id="palette-results"
                ref={listRef}
                role="listbox"
                aria-label="Command results"
                className="max-h-80 overflow-y-auto py-2"
              >
                {filtered.length === 0 && (
                  <li className="px-4 py-8 text-center text-sm text-[var(--text-secondary)] font-mono">
                    No results for &ldquo;{query}&rdquo;
                  </li>
                )}

                {navResults.length > 0 && (
                  <>
                    <li className="px-4 py-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--text-secondary)]" role="presentation">
                      Navigation
                    </li>
                    {navResults.map((item) => {
                      const globalIndex = filtered.indexOf(item);
                      const isSelected = globalIndex === selectedIndex;
                      const navItem = item as NavItem;
                      return (
                        <li
                          key={item.id}
                          id={`palette-item-${item.id}`}
                          data-index={globalIndex}
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => handleSelect(item)}
                          className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors ${
                            isSelected
                              ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                              : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          <span className="shrink-0">{navItem.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium">{item.label}</div>
                            <div className="text-xs text-[var(--text-secondary)] truncate">{item.description}</div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
                        </li>
                      );
                    })}
                  </>
                )}

                {projectResults.length > 0 && (
                  <>
                    <li className="px-4 py-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--text-secondary)] mt-1" role="presentation">
                      Projects
                    </li>
                    {projectResults.map((item) => {
                      const globalIndex = filtered.indexOf(item);
                      const isSelected = globalIndex === selectedIndex;
                      const projItem = item as ProjectItem;
                      return (
                        <li
                          key={item.id}
                          id={`palette-item-${item.id}`}
                          data-index={globalIndex}
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => handleSelect(item)}
                          className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors ${
                            isSelected
                              ? "bg-[var(--bg-elevated)]"
                              : "hover:bg-[var(--bg-elevated)]"
                          }`}
                        >
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: projItem.accent }}
                          />
                          <div className="flex-1 min-w-0">
                            <div className={`text-sm font-medium ${isSelected ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"}`}>
                              {item.label}
                            </div>
                            <div className="text-xs text-[var(--text-secondary)] truncate">{item.description}</div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            {projItem.categories.slice(0, 1).map((c) => (
                              <span key={c} className="text-[10px] font-mono text-[var(--text-secondary)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-1.5 py-0.5 rounded">
                                {c}
                              </span>
                            ))}
                          </div>
                        </li>
                      );
                    })}
                  </>
                )}
              </ul>

              {/* Footer hint */}
              <div className="px-4 py-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-[10px] font-mono text-[var(--text-secondary)]">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[9px]">↑↓</kbd> navigate</span>
                  <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[9px]">↵</kbd> select</span>
                  <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[9px]">esc</kbd> close</span>
                </div>
                <div className="flex items-center gap-1 text-[var(--accent-primary)]">
                  <Command className="w-3 h-3" />
                  <span>palette</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
