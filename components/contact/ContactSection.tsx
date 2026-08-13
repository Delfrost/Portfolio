"use client";

import React, { useState } from "react";
import { CopyEmailButton } from "./CopyEmailButton";
import { Mail, FileText, Send, Loader2, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const email = "anant.vijay@example.com";
  const [formState, setFormState] = useState<FormState>("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormState("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left: CTA text */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--accent-primary)]">
              <Send className="w-3.5 h-3.5" />
              <span>Let&apos;s Connect</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-primary)]">
              Ready to build something together?
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Whether you have an enterprise ERP project, a data analytics role, or game dev collaboration in mind — I&apos;m always open to new opportunities.
            </p>
          </div>

          {/* Direct email + social */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-sm font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Mail className="w-4 h-4 text-[var(--accent-primary)]" />
                <span>{email}</span>
              </a>
              <div className="flex items-center gap-2">
                <CopyEmailButton email={email} />
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2 text-sm font-mono text-[var(--text-secondary)]">
              <a href="https://github.com/yourname" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors">
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a href="https://linkedin.com/in/yourname" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors">
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors">
                <FileText className="w-4 h-4" />
                <span>Résumé</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-3">
          <div className="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 sm:p-8 shadow-sm">
            {formState === "success" ? (
              <div className="flex flex-col items-center justify-center py-10 space-y-4 text-center">
                <CheckCircle2 className="w-12 h-12 text-[var(--success)]" />
                <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">Message Sent!</h3>
                <p className="text-sm text-[var(--text-secondary)] max-w-xs">
                  Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
                <Button variant="ghost" size="sm" onClick={() => setFormState("idle")}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-mono font-medium text-[var(--text-secondary)]">
                      Name <span className="text-[var(--accent-danger)]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-colors font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-mono font-medium text-[var(--text-secondary)]">
                      Email <span className="text-[var(--accent-danger)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-colors font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-mono font-medium text-[var(--text-secondary)]">
                    Message <span className="text-[var(--accent-danger)]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-colors resize-none font-mono leading-relaxed"
                  />
                </div>

                {formState === "error" && (
                  <p className="text-sm text-[var(--accent-danger)] font-mono">
                    Something went wrong. Please try emailing directly instead.
                  </p>
                )}

                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs text-[var(--text-secondary)] font-mono">
                    I typically reply within 24 hours.
                  </p>
                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent-primary)] text-white text-sm font-medium hover:opacity-90 active:scale-[0.97] transition-all disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
