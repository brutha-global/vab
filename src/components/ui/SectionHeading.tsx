export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  size = "md",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  size?: "md" | "lg";
}) {
  return (
    <div
      className={`flex flex-col gap-4 ${align === "center" ? "items-center text-center" : "items-start text-left"}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
          {eyebrow}
        </span>
      )}
      <h2
        className={`max-w-3xl font-[family-name:var(--font-display)] font-bold tracking-tight text-ink ${
          size === "lg" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl lg:text-5xl"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl text-balance text-base leading-relaxed text-muted sm:text-lg`}>
          {description}
        </p>
      )}
    </div>
  );
}
