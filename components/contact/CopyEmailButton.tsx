"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { Copy, Check } from "lucide-react";

export interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
    }
  };

  return (
    <>
      <Button
        variant="secondary"
        size="md"
        onClick={handleCopy}
        className="font-mono text-xs sm:text-sm"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-[var(--success)]" />
            <span>Copied to Clipboard!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span>Copy Email</span>
          </>
        )}
      </Button>

      <Toast message={`Email "${email}" copied to clipboard!`} isVisible={copied} />
    </>
  );
}
