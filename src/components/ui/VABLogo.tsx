import Image from "next/image";

export function VABLogo({
  withWordmark = true,
  size = "md",
  variant = "mark",
}: {
  withWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "mark" | "full";
}) {
  const box = size === "lg" ? "h-14 w-14" : size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const px = size === "lg" ? 56 : size === "sm" ? 36 : 44;
  const text = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg";

  if (variant === "full") {
    const fullWidth = size === "lg" ? 220 : size === "sm" ? 120 : 160;
    return (
      <Image
        src="/vablogo.jpg"
        alt="VAB — Verified Artist Booking"
        width={fullWidth}
        height={Math.round(fullWidth * (800 / 703))}
        className="select-none rounded-2xl"
        priority
      />
    );
  }

  return (
    <div className="flex items-center gap-2.5">
      <div className={`relative shrink-0 ${box}`}>
        <Image
          src="/vab-mark.png"
          alt="VAB"
          width={px}
          height={px}
          className="select-none drop-shadow-[0_0_10px_rgba(212,175,55,0.35)]"
          priority
        />
      </div>
      {withWordmark && (
        <div className="flex flex-col leading-none">
          <span className={`font-[family-name:var(--font-display)] font-bold tracking-tight text-ink ${text}`}>
            VAB
          </span>
          {size !== "sm" && (
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-champagne">
              Verified Artist Booking
            </span>
          )}
        </div>
      )}
    </div>
  );
}
