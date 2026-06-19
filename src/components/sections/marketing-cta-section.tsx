import { Button } from "../ui/button";
import { Container } from "../layout/container";
import { cn } from "../../lib/cn";
import { ProductMarketingCtaButton } from "./product-marketing/product-marketing-cta-button";
import { ProductMarketingKicker } from "./product-marketing/product-marketing-kicker";
import type { ProductMarketingCta } from "./product-marketing/product-marketing.types";

export type MarketingCtaSectionProps = {
  title: string;
  body: string;
  ctaHref: string;
  ctaLabel: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
  primaryCta?: ProductMarketingCta;
  secondaryCta?: ProductMarketingCta;
  kicker?: string;
  /** `row` — side-by-side on larger screens; `stack` — vertical block (e.g. FAQ). */
  layout?: "row" | "stack";
  /** When true, uses centered product-marketing closing layout. */
  variant?: "default" | "product-marketing";
  /** Stable id for the heading when multiple CTAs could appear on one page. */
  titleId?: string;
  className?: string;
};

export function MarketingCtaSection({
  title,
  body,
  ctaHref,
  ctaLabel,
  secondaryCtaHref,
  secondaryCtaLabel,
  primaryCta,
  secondaryCta,
  kicker,
  layout = "row",
  variant = "default",
  titleId = "marketing-cta-title",
  className,
}: MarketingCtaSectionProps) {
  const isStack = layout === "stack";
  const isProductMarketing = variant === "product-marketing";
  const resolvedPrimary = primaryCta ?? {
    label: ctaLabel,
    href: ctaHref,
    icon: "arrow-right" as const,
  };
  const resolvedSecondary =
    secondaryCta ??
    (secondaryCtaHref && secondaryCtaLabel
      ? {
          label: secondaryCtaLabel,
          href: secondaryCtaHref,
          icon: "menu-lines" as const,
        }
      : undefined);

  if (isProductMarketing) {
    return (
      <section
        className={cn("af-marketing-closing bg-background", className)}
        aria-labelledby={titleId}
      >
        <Container size="marketing" className="af-marketing-container-centered space-y-5">
          {kicker ? (
            <div className="flex justify-center">
              <ProductMarketingKicker>{kicker}</ProductMarketingKicker>
            </div>
          ) : null}
          <h2
            id={titleId}
            className="af-marketing-display-section text-balance font-semibold text-foreground"
          >
            {title}
          </h2>
          <p className="af-marketing-section-copy text-muted-foreground">{body}</p>
          <div className="af-marketing-actions justify-center">
            <ProductMarketingCtaButton cta={resolvedPrimary} variant="primary" />
            {resolvedSecondary ? (
              <ProductMarketingCtaButton
                cta={resolvedSecondary}
                variant="ghost"
              />
            ) : null}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      className={cn(
        "rounded-2xl border border-border bg-surface-muted/40 p-8 sm:p-10",
        className,
      )}
      aria-labelledby={titleId}
    >
      <div
        className={cn(
          isStack
            ? "space-y-4"
            : "flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between",
        )}
      >
        <div className="space-y-2">
          <h2
            id={titleId}
            className={cn(
              "font-semibold tracking-tight text-foreground",
              isStack ? "text-xl" : "text-2xl sm:text-3xl",
            )}
          >
            {title}
          </h2>
          <p className="max-w-xl text-base leading-7 text-muted-foreground">
            {body}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 sm:shrink-0">
          <Button href={ctaHref} variant="primary" className="w-full sm:w-auto">
            {ctaLabel}
          </Button>
          {secondaryCtaHref && secondaryCtaLabel ? (
            <Button
              href={secondaryCtaHref}
              variant="outline"
              className="w-full sm:w-auto"
            >
              {secondaryCtaLabel}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
