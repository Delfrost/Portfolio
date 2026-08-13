import React from "react";
import { Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col gap-1 text-center sm:text-left">
          <p className="text-sm font-mono text-[var(--text-primary)] font-semibold">
            Anant Vijay — Portfolio v2.0
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            Built with Next.js, TypeScript & Tailwind
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/yourname"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors rounded-lg hover:bg-[var(--bg-elevated)]"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/yourname"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors rounded-lg hover:bg-[var(--bg-elevated)]"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a
            href="mailto:anant.vijay@example.com"
            className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors rounded-lg hover:bg-[var(--bg-elevated)]"
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors rounded-lg hover:bg-[var(--bg-elevated)]"
            aria-label="Download Résumé PDF"
          >
            <FileText className="w-5 h-5" />
          </a>
        </div>

        <div className="text-xs font-mono text-[var(--text-secondary)]">
          © {currentYear} • All rights reserved
        </div>
      </div>
    </footer>
  );
}
