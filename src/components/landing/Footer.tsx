import Link from "next/link";
import { Camera, Music2, PlaySquare, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { VABLogo } from "@/components/ui/VABLogo";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Features", href: "/home#features" },
      { label: "Artists", href: "/artists" },
      { label: "Top Bookings", href: "/top-bookings" },
      { label: "Charted Songs", href: "/charts" },
      { label: "Membership", href: "/home#membership" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About VAB", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Trust & Safety", href: "#" },
      { label: "Document Portal Guide", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas-soft pt-16">
      <Container className="flex flex-col gap-12">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 flex flex-col gap-4 sm:col-span-3 lg:col-span-1">
            <VABLogo variant="full" size="sm" />
            <p className="max-w-[220px] text-sm leading-relaxed text-muted">
              The verified booking platform for live talent — artists and agents, one workflow.
            </p>
            <VerifiedBadge label="Verified Platform" className="w-fit" />
          </div>

          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h4 className="text-sm font-semibold text-ink">{col.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-muted transition hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 border-t border-line py-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-faint">
            &copy; 2026 VAB — Verified Artist Booking. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {[Camera, X, Music2, PlaySquare].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-muted transition hover:bg-surface hover:text-ink"
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
