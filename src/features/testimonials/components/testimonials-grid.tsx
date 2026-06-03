import { TestimonialCard } from "@/features/testimonials/components/testimonial-card";
import {
  getTestimonialReadinessNote,
  summarizeTestimonialReadiness,
} from "@/features/testimonials/lib/testimonial-readiness";
import type { Testimonial } from "@/features/testimonials/types/testimonial.types";
import { cn } from "@/lib/cn";

export type TestimonialsGridProps = {
  testimonials: readonly Testimonial[];
  showReadinessNote?: boolean;
  className?: string;
};

export function TestimonialsGrid({
  testimonials,
  showReadinessNote = false,
  className,
}: TestimonialsGridProps) {
  const readiness = summarizeTestimonialReadiness(testimonials);
  const readinessNote = showReadinessNote
    ? getTestimonialReadinessNote(readiness)
    : null;

  if (testimonials.length === 0) {
    return (
      <p className={cn("text-sm text-muted-foreground", className)}>
        {getTestimonialReadinessNote("empty")}
      </p>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {readinessNote ? (
        <p
          className="rounded-lg border border-border bg-surface-muted px-4 py-3 text-sm text-muted-foreground"
          role="status"
        >
          {readinessNote}
        </p>
      ) : null}
      <ul className="grid gap-6 md:grid-cols-2">
        {testimonials.map((item) => (
          <li key={item.id}>
            <TestimonialCard testimonial={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}
