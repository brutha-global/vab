export function Avatar({
  initials,
  gradient,
  size = "md",
}: {
  initials: string;
  gradient: string;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "lg" ? "h-16 w-16 text-lg rounded-2xl" : size === "sm" ? "h-9 w-9 text-xs rounded-lg" : "h-12 w-12 text-sm rounded-xl";

  return (
    <div
      className={`flex shrink-0 items-center justify-center bg-gradient-to-br font-[family-name:var(--font-display)] font-bold text-canvas ${gradient} ${dims}`}
    >
      {initials}
    </div>
  );
}
