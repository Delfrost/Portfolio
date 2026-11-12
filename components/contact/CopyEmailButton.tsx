"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Check } from "lucide-react";
import { soundFx } from "@/lib/sound";

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function handleCopy() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      soundFx.playConfirm();
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  }

  return <button type="button" onClick={handleCopy} className="inline-flex items-center gap-2 px-3 py-2 border border-current text-xs font-mono cursor-pointer" aria-live="polite">
    {status === "copied" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
    {status === "copied" ? "Copied!" : status === "error" ? "Copy failed — select address" : "Copy address"}
  </button>;
}
