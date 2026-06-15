import { Button } from "../../ui/button";
import { Container } from "../../layout/container";
import { cn } from "../../../lib/cn";
import type { ProductMarketingCta } from "./product-marketing.types";

export type BuilderHeroShowcaseSectionProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta: ProductMarketingCta;
  secondaryCta?: ProductMarketingCta;
  proofPills?: string[];
  className?: string;
};

function HeroPreviewScene() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[4.5rem] bottom-0 -z-10 hidden overflow-hidden lg:block lg:inset-x-auto lg:left-[28%] lg:right-[-12%]"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(90deg, color-mix(in oklch, var(--border), transparent 48%) 1px, transparent 1px), linear-gradient(color-mix(in oklch, var(--border), transparent 52%) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "linear-gradient(90deg, transparent, black 16%, black 78%, transparent)",
        }}
      />

      <div className="af-hero-showcase-card-side-a absolute right-[38%] top-[11rem] w-[min(24vw,360px)] rotate-[-6deg] overflow-hidden rounded-marketing-xl border border-border/80 bg-surface/80 shadow-hero-marketing backdrop-blur-md">
        <PreviewToolbar />
        <div className="space-y-3 bg-gradient-to-b from-surface to-surface-soft p-6">
          <PreviewBlockRow count={2} />
          <PreviewBlockRow count={2} />
        </div>
      </div>

      <div className="af-hero-showcase-card-main absolute right-[7vw] top-16 h-[580px] w-[min(34vw,560px)] overflow-hidden rounded-marketing-xl border border-border/80 bg-surface/85 shadow-hero-marketing backdrop-blur-md">
        <PreviewToolbar />
        <div className="space-y-6 bg-gradient-to-b from-surface to-surface-soft p-6">
          <PreviewNav />
          <div className="grid grid-cols-[1fr_0.75fr] gap-4">
            <div className="space-y-3 py-2">
              <div className="h-3 w-24 rounded-full bg-marketing-accent" />
              <div className="h-5 w-4/5 rounded-full bg-foreground/85" />
              <div className="h-3 w-full rounded-full bg-muted/35" />
              <div className="h-3 w-2/3 rounded-full bg-muted/35" />
            </div>
            <div className="rounded-marketing-md bg-gradient-to-br from-marketing-accent/25 to-primary/10" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <PreviewMiniSection />
            <PreviewMiniSection />
            <PreviewMiniSection />
          </div>
        </div>
      </div>

      <div className="af-hero-showcase-card-side-b absolute right-[4vw] top-[32rem] w-[min(25vw,390px)] rotate-[5deg] overflow-hidden rounded-marketing-xl border border-border/80 bg-surface/80 shadow-card-marketing backdrop-blur-md">
        <PreviewToolbar />
        <div className="grid grid-cols-3 gap-3 bg-gradient-to-b from-surface to-surface-soft p-6">
          <PreviewMiniSection compact />
          <PreviewMiniSection compact />
          <PreviewMiniSection compact />
        </div>
      </div>

      <div className="absolute right-[10vw] top-[28rem] w-56 rounded-marketing-lg border border-border bg-surface/95 p-4 shadow-card-marketing">
        <p className="text-sm font-semibold text-foreground">Export-ready files</p>
        <div className="mt-3 space-y-2 text-xs text-muted-foreground">
          <div className="flex justify-between gap-2">
            <span>index.html</span>
            <span>prepared</span>
          </div>
          <div className="flex justify-between gap-2">
            <span>styles.css</span>
            <span>prepared</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PreviewToolbar() {
  return (
    <div className="flex h-11 items-center justify-between gap-3 border-b border-border bg-surface-soft/80 px-4">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="size-2 rounded-full bg-muted/50" />
        <span className="size-2 rounded-full bg-muted/50" />
        <span className="size-2 rounded-full bg-muted/50" />
      </div>
      <div className="h-4 w-32 rounded-full bg-border/70" aria-hidden="true" />
    </div>
  );
}

function PreviewNav() {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="h-4 w-28 rounded-full bg-foreground/85" aria-hidden="true" />
      <div className="flex gap-2" aria-hidden="true">
        <span className="h-2.5 w-11 rounded-full bg-muted/35" />
        <span className="h-2.5 w-11 rounded-full bg-muted/35" />
        <span className="h-2.5 w-11 rounded-full bg-muted/35" />
      </div>
    </div>
  );
}

function PreviewBlockRow({ count }: { count: number }) {
  return (
    <div className="space-y-2 rounded-marketing-md border border-border/70 bg-surface p-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="h-2.5 rounded-full bg-muted/35"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function PreviewMiniSection({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-2 rounded-marketing-md border border-border/70 bg-surface p-3">
      {Array.from({ length: compact ? 2 : 3 }).map((_, index) => (
        <div
          key={index}
          className="h-2 rounded-full bg-muted/35"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/** Animated finished-site preview hero for product-marketing homepages. */
export function BuilderHeroShowcaseSection({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  proofPills = [],
  className,
}: BuilderHeroShowcaseSectionProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-background py-24 sm:py-28 lg:min-h-[820px] lg:py-32",
        className,
      )}
      aria-labelledby="builder-hero-showcase-title"
    >
      <HeroPreviewScene />
      <Container className="relative">
        <div className="max-w-2xl space-y-6">
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-marketing-accent">
              {eyebrow}
            </p>
          ) : null}
          <h1
            id="builder-hero-showcase-title"
            className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {title}
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-8 text-muted-foreground sm:text-xl">
            {description}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              href={primaryCta.href}
              variant="primary"
              className="rounded-full px-5 shadow-hero-marketing"
            >
              {primaryCta.label}
            </Button>
            {secondaryCta ? (
              <Button
                href={secondaryCta.href}
                variant="outline"
                className="rounded-full px-5"
              >
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
          {proofPills.length > 0 ? (
            <ul
              className="flex flex-wrap gap-2 pt-2"
              aria-label="Product highlights"
            >
              {proofPills.map((pill) => (
                <li
                  key={pill}
                  className="rounded-full border border-border bg-surface-soft px-3 py-1 text-sm font-medium text-muted-foreground"
                >
                  {pill}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
