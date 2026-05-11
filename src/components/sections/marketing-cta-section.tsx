import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export type MarketingCtaSectionProps = {
  title: string;
  body: string;
  ctaHref: string;
  ctaLabel: string;
  /** Stable id for the heading when multiple CTAs could appear on one page. */
  titleId?: string;
  className?: string;
};

export function MarketingCtaSection({
  title,
  body,
  ctaHref,
  ctaLabel,
  titleId = "marketing-cta-title",
  className,
}: MarketingCtaSectionProps) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-border bg-surface-muted/40 p-8 sm:p-10",
        className,
      )}
      aria-labelledby={titleId}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <h2 id={titleId} className="text-2xl font-semibold text-foreground">
            {title}
          </h2>
          <p className="max-w-xl text-muted-foreground">{body}</p>
        </div>
        <Button href={ctaHref} variant="primary">
          {ctaLabel}
        </Button>
      </div>
    </section>
  );
}
