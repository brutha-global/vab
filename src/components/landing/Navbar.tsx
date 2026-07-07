"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { VABLogo } from "@/components/ui/VABLogo";

const links = [
  { href: "/home#features", label: "Features" },
  { href: "/artists", label: "Artists" },
  { href: "/top-bookings", label: "Top Bookings" },
  { href: "/charts", label: "Charts" },
  { href: "/home#membership", label: "Membership" },
  { href: "/home#how-it-works", label: "How It Works" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/80 backdrop-blur-lg">
      <Container className="flex items-center justify-between py-4">
        <Link href="/home" className="shrink-0">
          <VABLogo size="sm" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted transition hover:bg-surface hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="#final-cta" className="text-sm font-medium text-muted transition hover:text-ink">
            Log in
          </a>
          <a
            href="#final-cta"
            className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-sm font-semibold text-canvas transition hover:opacity-90"
          >
            Get Verified
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" strokeWidth={2.5} />
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-line bg-canvas px-6 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-muted transition hover:bg-surface hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href="#final-cta"
              onClick={() => setOpen(false)}
              className="rounded-full border border-line-strong px-4 py-2.5 text-center text-sm font-medium text-ink"
            >
              Log in
            </a>
            <a
              href="#final-cta"
              onClick={() => setOpen(false)}
              className="rounded-full bg-gradient-brand px-4 py-2.5 text-center text-sm font-semibold text-canvas"
            >
              Get Verified
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
