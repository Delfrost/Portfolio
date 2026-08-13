import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Terminal, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[var(--bg-primary)] text-[var(--text-primary)] font-mono">
      <div className="max-w-md w-full p-8 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-6 text-center shadow-xl">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center">
          <Terminal className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs text-[var(--accent-danger)] uppercase tracking-widest font-bold">
            ERROR 404 — ROUTE_NOT_FOUND
          </span>
          <h1 className="text-3xl font-display font-bold">Lost in hyperspace?</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            The page or resource you requested does not exist or has been refactored.
          </p>
        </div>

        <div className="p-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-left text-[var(--text-secondary)] font-mono">
          <code>$ curl -I https://anant.dev/requested-page</code>
          <br />
          <span className="text-[var(--accent-danger)]">HTTP/1.1 404 Not Found</span>
        </div>

        <Link href="/" className="inline-block">
          <Button variant="primary" size="md">
            <Home className="w-4 h-4" />
            <span>Back to Safety</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
