import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Avatar } from "@/components/ui/Avatar";
import { testimonials } from "@/lib/mockData";

export function Testimonials() {
  return (
    <section className="bg-canvas-soft py-24 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading eyebrow="From the platform" title="Artists and agents, both covered" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {testimonials.map((t) => (
            <div key={t.name} className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-7">
              <div className="flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold" />
                ))}
              </div>
              <p className="text-base leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-auto flex items-center gap-3 pt-2">
                <Avatar initials={t.initials} gradient={t.gradient} size="sm" />
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-muted">
                    {t.role} &middot; {t.org}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
