import { Container } from "../../layout/container";
import { cn } from "../../../lib/cn";
import { ProductMarketingCtaButton } from "./product-marketing-cta-button";
import { ProductMarketingKicker } from "./product-marketing-kicker";
import type { ProductMarketingCta } from "./product-marketing.types";

export type BuilderHeroShowcaseSectionProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta: ProductMarketingCta;
  secondaryCta?: ProductMarketingCta;
  proofPills?: string[];
  exportChipLabel?: string;
  className?: string;
};

function SiteToolbar() {
  return (
    <div className="af-hero-site-toolbar">
      <div className="af-hero-toolbar-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="af-hero-toolbar-address" aria-hidden="true" />
    </div>
  );
}

function PreviewNav({ lineCount = 3 }: { lineCount?: number }) {
  return (
    <div className="af-hero-preview-nav">
      <div className="af-hero-logo-line" aria-hidden="true" />
      <div className="af-hero-nav-lines" aria-hidden="true">
        {Array.from({ length: lineCount }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
    </div>
  );
}

function PreviewSection({ lineCount = 2 }: { lineCount?: number }) {
  return (
    <div className="af-hero-preview-section">
      {Array.from({ length: lineCount }).map((_, index) => (
        <div key={index} className="af-hero-mini-line" aria-hidden="true" />
      ))}
    </div>
  );
}

function HeroPreviewScene() {
  return (
    <div className="af-hero-scene" aria-hidden="true">
      <div className="af-hero-scene-grid" />

      <div className="af-hero-site-card af-hero-site-card--side-a">
        <SiteToolbar />
        <div className="af-hero-site-body">
          <div className="af-hero-preview-kicker" aria-hidden="true" />
          <div className="af-hero-preview-title-block" aria-hidden="true" />
          <div className="af-hero-preview-line" aria-hidden="true" />
          <div
            className="af-hero-preview-line af-hero-preview-line--short"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="af-hero-site-card af-hero-site-card--main">
        <SiteToolbar />
        <div className="af-hero-site-body">
          <PreviewNav lineCount={3} />
          <div className="af-hero-preview-hero">
            <div className="af-hero-preview-copy">
              <div className="af-hero-preview-kicker" aria-hidden="true" />
              <div className="af-hero-preview-title-block" aria-hidden="true" />
              <div className="af-hero-preview-line" aria-hidden="true" />
              <div
                className="af-hero-preview-line af-hero-preview-line--short"
                aria-hidden="true"
              />
            </div>
            <div className="af-hero-preview-image" aria-hidden="true" />
          </div>
          <div className="af-hero-preview-sections">
            <PreviewSection />
            <PreviewSection />
            <PreviewSection />
          </div>
        </div>
      </div>

      <div className="af-hero-site-card af-hero-site-card--side-b">
        <SiteToolbar />
        <div className="af-hero-site-body">
          <div className="af-hero-preview-kicker" aria-hidden="true" />
          <div className="af-hero-preview-line" aria-hidden="true" />
          <div
            className="af-hero-preview-line af-hero-preview-line--short"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="af-hero-site-card af-hero-site-card--side-c">
        <SiteToolbar />
        <div className="af-hero-site-body">
          <div className="af-hero-preview-line" aria-hidden="true" />
          <div
            className="af-hero-preview-line af-hero-preview-line--short"
            aria-hidden="true"
          />
          <div className="af-hero-preview-kicker" aria-hidden="true" />
        </div>
      </div>

      <div className="af-hero-site-card af-hero-site-card--side-d">
        <SiteToolbar />
        <div className="af-hero-site-body">
          <div className="af-hero-preview-kicker" aria-hidden="true" />
          <div className="af-hero-preview-line" aria-hidden="true" />
        </div>
      </div>

      <div className="af-hero-export-chip">
        <p>Hosting handoff prepared</p>
        <div className="af-hero-file-row">
          <span>index.html</span>
          <span>ready</span>
        </div>
        <div className="af-hero-file-row">
          <span>styles.css</span>
          <span>ready</span>
        </div>
      </div>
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
  const primary = {
    ...primaryCta,
    icon: primaryCta.icon ?? "arrow-right",
  };
  const secondary = secondaryCta
    ? {
        ...secondaryCta,
        icon: secondaryCta.icon ?? "arrow-right",
      }
    : undefined;

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-background pt-[116px] pb-[86px] sm:pt-[124px] lg:min-h-[820px]",
        className,
      )}
      aria-labelledby="builder-hero-showcase-title"
    >
      <HeroPreviewScene />

      <Container size="marketing" className="af-marketing-hero-container relative">
        <div className="w-full max-w-[760px] space-y-6 pt-[22px]">
          {eyebrow ? <ProductMarketingKicker>{eyebrow}</ProductMarketingKicker> : null}

          <h1
            id="builder-hero-showcase-title"
            className="af-marketing-display-hero text-balance font-semibold text-foreground"
          >
            {title}
          </h1>

          <p className="max-w-[62ch] text-pretty text-lg leading-[1.48] text-muted-foreground sm:text-[clamp(1.125rem,2.2vw,1.4375rem)]">
            {description}
          </p>

          <div className="af-marketing-actions">
            <ProductMarketingCtaButton cta={primary} variant="primary" />
            {secondary ? (
              <ProductMarketingCtaButton cta={secondary} variant="ghost" />
            ) : null}
          </div>

          {proofPills.length > 0 ? (
            <ul
              className="flex flex-wrap gap-2.5 pt-2"
              aria-label="Daymark promise"
            >
              {proofPills.map((pill) => (
                <li key={pill} className="af-marketing-proof-pill">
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
