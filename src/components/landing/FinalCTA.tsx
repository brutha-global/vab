"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Mic2, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function FinalCTA() {
  const [role, setRole] = useState<"artist" | "agent">("artist");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <section id="final-cta" className="py-24 sm:py-28">
      <Container>
        <div className="animate-gradient-pan bg-gradient-brand relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-12 lg:px-20">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative flex flex-col items-center gap-6">
            <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-canvas sm:text-4xl lg:text-5xl">
              Ready to get booked — or start booking?
            </h2>
            <p className="max-w-xl text-balance text-sm text-canvas/80 sm:text-base">
              Create your verified profile in minutes. No fees to browse, no long-term contracts.
            </p>

            <div className="mt-2 inline-flex rounded-full bg-canvas/15 p-1">
              <button
                onClick={() => setRole("artist")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  role === "artist" ? "bg-canvas text-ink" : "text-canvas/80"
                }`}
              >
                <Mic2 className="h-3.5 w-3.5" strokeWidth={2.5} />
                I&apos;m an Artist
              </button>
              <button
                onClick={() => setRole("agent")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  role === "agent" ? "bg-canvas text-ink" : "text-canvas/80"
                }`}
              >
                <Users className="h-3.5 w-3.5" strokeWidth={2.5} />
                I&apos;m an Agent
              </button>
            </div>

            {submitted ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-canvas px-5 py-3 text-sm font-semibold text-ink">
                <CheckCircle2 className="h-4 w-4 text-success" strokeWidth={2.5} />
                You&apos;re on the list — check {email} for next steps.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-4 flex w-full max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={role === "artist" ? "you@yourband.com" : "you@youragency.com"}
                  className="w-full flex-1 rounded-full border border-transparent bg-canvas px-5 py-3 text-sm text-ink placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-canvas"
                />
                <button
                  type="submit"
                  className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-canvas px-5 py-3 text-sm font-semibold text-ink transition hover:bg-canvas-soft"
                >
                  Get Verified
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
