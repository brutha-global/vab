import { BadgeCheck } from "lucide-react";

export function VerifiedBadge({ label = "Verified", className = "" }: { label?: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-verified/30 bg-verified/10 px-2.5 py-1 text-xs font-medium text-verified ${className}`}
    >
      <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.5} />
      {label}
    </span>
  );
}
