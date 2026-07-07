"use client";

import { useState } from "react";
import { Sparkles, X } from "lucide-react";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative flex items-center justify-center gap-2 bg-gradient-brand px-4 py-2 text-center text-sm font-medium text-canvas">
      <Sparkles className="hidden h-4 w-4 shrink-0 sm:block" strokeWidth={2.5} />
      <p className="truncate">
        Now onboarding verified artists &amp; agents in 40+ cities —{" "}
        <a href="/home#membership" className="underline underline-offset-2">
          apply for early access
        </a>
      </p>
      <button
        aria-label="Dismiss announcement"
        onClick={() => setVisible(false)}
        className="absolute right-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition hover:bg-black/10"
      >
        <X className="h-4 w-4" strokeWidth={2.5} />
      </button>
    </div>
  );
}
