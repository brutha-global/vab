"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const SPLASH_DURATION_MS = 4000;

export default function Splash() {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const leaveTimer = setTimeout(() => setLeaving(true), SPLASH_DURATION_MS - 400);
    const redirectTimer = setTimeout(() => router.replace("/home"), SPLASH_DURATION_MS);
    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-canvas transition-opacity duration-500 ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[130px]" />
        <div className="absolute left-1/3 top-1/4 h-[300px] w-[300px] rounded-full bg-bronze/20 blur-[110px]" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-champagne) 1px, transparent 1px), linear-gradient(to bottom, var(--color-champagne) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative flex flex-col items-center">
        <div className="relative animate-splash-pulse">
          <div className="relative animate-splash-glitch overflow-hidden rounded-3xl">
            <Image
              src="/vablogo.jpg"
              alt="VAB — Verified Artist Booking"
              width={260}
              height={296}
              priority
              className="select-none"
            />
            <div className="pointer-events-none absolute inset-x-0 -inset-y-1/2 overflow-hidden">
              <div className="animate-splash-scan h-1/3 w-full bg-gradient-to-b from-transparent via-highlight/50 to-transparent" />
            </div>
          </div>

          {/* RGB-split glitch ghosts */}
          <Image
            src="/vablogo.jpg"
            alt=""
            aria-hidden
            width={260}
            height={296}
            className="animate-splash-glitch-r pointer-events-none absolute top-0 left-0 select-none mix-blend-screen"
            style={{ filter: "hue-rotate(160deg) saturate(1.8)" }}
          />
          <Image
            src="/vablogo.jpg"
            alt=""
            aria-hidden
            width={260}
            height={296}
            className="animate-splash-glitch-r pointer-events-none absolute top-0 left-0 select-none mix-blend-screen"
            style={{ filter: "hue-rotate(-140deg) saturate(1.8)", animationDelay: "0.15s" }}
          />
        </div>

        <p className="animate-fade-up mt-9 text-xs font-semibold uppercase tracking-[0.35em] text-champagne">
          Verified Artist Booking
        </p>

        <div className="mt-8 h-[3px] w-56 overflow-hidden rounded-full bg-surface">
          <div className="animate-splash-progress h-full bg-gradient-brand" />
        </div>
      </div>
    </div>
  );
}
